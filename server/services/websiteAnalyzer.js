const axios = require('axios');
const cheerio = require('cheerio');

class WebsiteAnalyzer {
  async analyzeWebsite(url) {
    if (!url || url === 'No website' || !url.startsWith('http')) {
      return {
        hasWebsite: false,
        quality: 'none',
        isOutdated: false,
        lastUpdated: null,
        technologies: []
      };
    }

    try {
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      const html = response.data;
      const $ = cheerio.load(html);

      // Check for modern web technologies
      const technologies = this.detectTechnologies(html, $);
      
      // Check for outdated indicators
      const isOutdated = this.checkIfOutdated(html, $, technologies);
      
      // Estimate last updated (check meta tags, copyright year, etc.)
      const lastUpdated = this.estimateLastUpdated(html, $);

      // Determine quality score
      const quality = this.determineQuality(technologies, isOutdated, $);

      return {
        hasWebsite: true,
        url: url,
        quality: quality,
        isOutdated: isOutdated,
        lastUpdated: lastUpdated,
        technologies: technologies,
        hasMobileVersion: this.hasMobileVersion($),
        hasSSL: url.startsWith('https://')
      };
    } catch (error) {
      console.error(`Error analyzing website ${url}:`, error.message);
      return {
        hasWebsite: true,
        url: url,
        quality: 'unknown',
        isOutdated: true,
        error: error.message
      };
    }
  }

  detectTechnologies(html, $) {
    const technologies = [];

    // Check for React/Vue/Angular
    if (html.includes('react') || html.includes('React')) technologies.push('React');
    if (html.includes('vue') || html.includes('Vue')) technologies.push('Vue');
    if (html.includes('angular') || html.includes('Angular')) technologies.push('Angular');

    // Check for jQuery (often indicates older sites)
    if (html.includes('jquery') || $('script[src*="jquery"]').length > 0) {
      technologies.push('jQuery');
    }

    // Check for WordPress
    if (html.includes('wp-content') || html.includes('wordpress')) {
      technologies.push('WordPress');
    }

    // Check for modern CSS frameworks
    if (html.includes('bootstrap')) technologies.push('Bootstrap');
    if (html.includes('tailwind')) technologies.push('Tailwind');

    return technologies;
  }

  checkIfOutdated(html, $, technologies) {
    // Multiple indicators of outdated websites
    
    // 1. Old copyright year
    const currentYear = new Date().getFullYear();
    const copyrightMatch = html.match(/copyright.*?(\d{4})/i);
    if (copyrightMatch) {
      const year = parseInt(copyrightMatch[1]);
      if (currentYear - year > 3) return true;
    }

    // 2. Old HTML/technologies
    if (html.includes('HTML 4') || html.includes('XHTML 1.0')) return true;
    
    // 3. Flash content (very outdated)
    if (html.includes('flash') || html.includes('swf')) return true;

    // 4. Table-based layouts (old design pattern)
    const tableLayouts = $('table[width], table[cellpadding]').length;
    if (tableLayouts > 2) return true;

    // 5. No mobile responsiveness indicators
    const viewport = $('meta[name="viewport"]').length;
    if (!viewport) return true;

    // 6. Old jQuery without modern frameworks
    if (technologies.includes('jQuery') && technologies.length === 1) {
      return true;
    }

    return false;
  }

  estimateLastUpdated(html, $) {
    // Try to find last modified date from various sources
    const lastModified = $('meta[property="article:modified_time"]').attr('content') ||
                        $('meta[name="last-modified"]').attr('content');
    
    if (lastModified) {
      return lastModified;
    }

    // Check copyright year
    const copyrightMatch = html.match(/copyright.*?(\d{4})/i);
    if (copyrightMatch) {
      return `${copyrightMatch[1]}-01-01`;
    }

    return null;
  }

  determineQuality(technologies, isOutdated, $) {
    if (isOutdated) return 'poor';
    
    if (technologies.length === 0) return 'basic';
    
    const modernTechs = technologies.filter(t => 
      ['React', 'Vue', 'Angular', 'Tailwind'].includes(t)
    );
    
    if (modernTechs.length > 0) return 'excellent';
    if (technologies.includes('Bootstrap') || technologies.includes('WordPress')) {
      return 'good';
    }
    
    return 'fair';
  }

  hasMobileVersion($) {
    const viewport = $('meta[name="viewport"]').length > 0;
    const responsiveClasses = $('[class*="mobile"], [class*="responsive"]').length > 0;
    return viewport || responsiveClasses;
  }
}

module.exports = new WebsiteAnalyzer();

