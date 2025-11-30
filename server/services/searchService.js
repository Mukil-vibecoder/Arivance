const aiAnalyzer = require('./aiAnalyzer');
const googleMapsService = require('./googleMapsService');
const businessDirectoryService = require('./businessDirectoryService');
const websiteAnalyzer = require('./websiteAnalyzer');
const socialMediaService = require('./socialMediaService');

class SearchService {
  async findCustomers({ serviceDescription, location, customerCriteria }) {
    console.log('Starting customer search...');
    
    // Step 1: Use AI to understand the search intent and extract key information
    const searchParams = await aiAnalyzer.analyzeSearchIntent({
      serviceDescription,
      location,
      customerCriteria
    });

    console.log('AI Analysis:', searchParams);

    // Step 2: Search for businesses in the location
    const businesses = await googleMapsService.searchBusinesses({
      location: searchParams.location,
      businessType: searchParams.businessType,
      keywords: searchParams.keywords
    });

    console.log(`Found ${businesses.length} businesses`);

    // Step 3: Enrich each business with additional data
    const enrichedBusinesses = await Promise.all(
      businesses.map(async (business) => {
        try {
          // Check website availability and quality
          const websiteInfo = await websiteAnalyzer.analyzeWebsite(business.website);
          
          // Get social media presence
          const socialMedia = await socialMediaService.getSocialMediaPresence(
            business.name,
            business.location
          );

          // Use AI to determine if this business matches the criteria
          const matchScore = await aiAnalyzer.evaluateMatch({
            business,
            serviceDescription,
            customerCriteria,
            websiteInfo,
            socialMedia
          });

          return {
            ...business,
            websiteInfo,
            socialMedia,
            matchScore,
            whyTheyNeedService: matchScore.reasons
          };
        } catch (error) {
          console.error(`Error enriching business ${business.name}:`, error);
          return {
            ...business,
            websiteInfo: { hasWebsite: false, error: error.message },
            socialMedia: {},
            matchScore: { score: 0, reasons: [] }
          };
        }
      })
    );

    // Step 4: Filter and sort by relevance
    const relevantBusinesses = enrichedBusinesses
      .filter(b => b.matchScore.score > 0.3)
      .sort((a, b) => b.matchScore.score - a.matchScore.score)
      .slice(0, 50); // Limit to top 50 results

    return {
      totalFound: businesses.length,
      relevantResults: relevantBusinesses.length,
      customers: relevantBusinesses.map(b => ({
        businessName: b.name,
        ownerName: b.ownerName || 'Not available',
        address: b.address || b.location,
        phone: b.phone || 'Not available',
        website: b.website || 'No website',
        hasWebsite: b.websiteInfo?.hasWebsite || false,
        websiteQuality: b.websiteInfo?.quality || 'unknown',
        websiteLastUpdated: b.websiteInfo?.lastUpdated || null,
        isOutdated: b.websiteInfo?.isOutdated || false,
        socialMediaPresence: {
          facebook: b.socialMedia?.facebook || false,
          instagram: b.socialMedia?.instagram || false,
          linkedin: b.socialMedia?.linkedin || false,
          maps: b.socialMedia?.maps || false
        },
        onlinePresenceScore: this.calculateOnlinePresenceScore(b),
        matchScore: Math.round(b.matchScore.score * 100),
        whyTheyNeedService: b.whyTheyNeedService,
        verified: b.verified || false,
        lastVerified: new Date().toISOString()
      }))
    };
  }

  calculateOnlinePresenceScore(business) {
    let score = 0;
    if (business.websiteInfo?.hasWebsite) score += 30;
    if (business.socialMedia?.facebook) score += 20;
    if (business.socialMedia?.instagram) score += 20;
    if (business.socialMedia?.linkedin) score += 15;
    if (business.socialMedia?.maps) score += 15;
    return Math.min(100, score);
  }
}

module.exports = new SearchService();

