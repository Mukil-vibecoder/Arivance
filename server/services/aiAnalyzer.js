const axios = require('axios');

class AIAnalyzer {
  constructor() {
    // Using OpenAI API or a fallback to a simple keyword extractor
    this.useOpenAI = process.env.OPENAI_API_KEY ? true : false;
  }

  async analyzeSearchIntent({ serviceDescription, location, customerCriteria }) {
    if (this.useOpenAI) {
      return await this.analyzeWithOpenAI({ serviceDescription, location, customerCriteria });
    } else {
      return this.analyzeWithKeywordExtraction({ serviceDescription, location, customerCriteria });
    }
  }

  async analyzeWithOpenAI({ serviceDescription, location, customerCriteria }) {
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: 'You are an expert at analyzing business search queries. Extract key information: location, business type, keywords for searching, and specific criteria.'
            },
            {
              role: 'user',
              content: `Service: ${serviceDescription}\nLocation: ${location}\nCustomer Criteria: ${customerCriteria}\n\nExtract: location (city/area), business type, search keywords, and specific requirements. Return JSON format.`
            }
          ],
          temperature: 0.3
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const content = response.data.choices[0].message.content;
      return JSON.parse(content);
    } catch (error) {
      console.error('OpenAI API error:', error.message);
      return this.analyzeWithKeywordExtraction({ serviceDescription, location, customerCriteria });
    }
  }

  analyzeWithKeywordExtraction({ serviceDescription, location, customerCriteria }) {
    // Simple keyword extraction as fallback
    const text = `${serviceDescription} ${customerCriteria}`.toLowerCase();
    
    // Extract business types
    const businessTypes = [];
    if (text.includes('shop') || text.includes('store')) businessTypes.push('shop', 'store');
    if (text.includes('restaurant') || text.includes('cafe')) businessTypes.push('restaurant', 'cafe');
    if (text.includes('business') || text.includes('company')) businessTypes.push('business', 'company');
    
    // Extract keywords
    const keywords = [];
    if (text.includes('website') || text.includes('web')) keywords.push('website', 'web design');
    if (text.includes('outdated')) keywords.push('outdated website');
    if (text.includes('small')) keywords.push('small business');
    
    return {
      location: location,
      businessType: businessTypes.length > 0 ? businessTypes[0] : 'business',
      keywords: keywords.length > 0 ? keywords : ['business', 'shop'],
      requirements: customerCriteria
    };
  }

  async evaluateMatch({ business, serviceDescription, customerCriteria, websiteInfo, socialMedia }) {
    if (this.useOpenAI) {
      return await this.evaluateWithOpenAI({ business, serviceDescription, customerCriteria, websiteInfo, socialMedia });
    } else {
      return this.evaluateWithRules({ business, serviceDescription, customerCriteria, websiteInfo, socialMedia });
    }
  }

  async evaluateWithOpenAI({ business, serviceDescription, customerCriteria, websiteInfo, socialMedia }) {
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: 'You are an expert at matching businesses with service providers. Evaluate if a business needs the service and provide a score (0-1) and reasons.'
            },
            {
              role: 'user',
              content: `Service: ${serviceDescription}\nCustomer Criteria: ${customerCriteria}\nBusiness: ${business.name}\nHas Website: ${websiteInfo?.hasWebsite}\nWebsite Outdated: ${websiteInfo?.isOutdated}\n\nEvaluate match and return JSON: {score: 0-1, reasons: []}`
            }
          ],
          temperature: 0.3
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const content = response.data.choices[0].message.content;
      return JSON.parse(content);
    } catch (error) {
      console.error('OpenAI API error:', error.message);
      return this.evaluateWithRules({ business, serviceDescription, customerCriteria, websiteInfo, socialMedia });
    }
  }

  evaluateWithRules({ business, serviceDescription, customerCriteria, websiteInfo, socialMedia }) {
    let score = 0.5; // Base score
    const reasons = [];

    // Check website criteria
    const criteria = customerCriteria.toLowerCase();
    if (criteria.includes('no website') || criteria.includes('do not have a website')) {
      if (!websiteInfo?.hasWebsite) {
        score += 0.3;
        reasons.push('Does not have a website');
      }
    }

    if (criteria.includes('outdated') || criteria.includes('old website')) {
      if (websiteInfo?.isOutdated) {
        score += 0.3;
        reasons.push('Has an outdated website');
      }
    }

    // Check business type match
    const serviceDesc = serviceDescription.toLowerCase();
    if (serviceDesc.includes('web') || serviceDesc.includes('website')) {
      if (!websiteInfo?.hasWebsite || websiteInfo?.isOutdated) {
        score += 0.2;
        reasons.push('Needs website development or improvement');
      }
    }

    return {
      score: Math.min(1, score),
      reasons: reasons.length > 0 ? reasons : ['Potential match based on location and business type']
    };
  }
}

module.exports = new AIAnalyzer();

