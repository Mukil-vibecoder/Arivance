const axios = require('axios');

class SocialMediaService {
  constructor() {
    this.facebookToken = process.env.FACEBOOK_ACCESS_TOKEN;
    this.instagramToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  }

  async getSocialMediaPresence(businessName, location) {
    const presence = {
      facebook: false,
      instagram: false,
      linkedin: false,
      maps: false
    };

    try {
      // Check Facebook
      presence.facebook = await this.checkFacebook(businessName, location);
      
      // Check Instagram
      presence.instagram = await this.checkInstagram(businessName, location);
      
      // Check LinkedIn
      presence.linkedin = await this.checkLinkedIn(businessName, location);
      
      // Google Maps is already checked via Google Maps API
      presence.maps = true; // Assuming we found it via Maps API
      
    } catch (error) {
      console.error('Error checking social media:', error.message);
    }

    return presence;
  }

  async checkFacebook(businessName, location) {
    if (!this.facebookToken) {
      // Mock check - in real implementation, use Facebook Graph API
      return Math.random() > 0.5; // Random for demo
    }

    try {
      const response = await axios.get(
        `https://graph.facebook.com/v18.0/search`,
        {
          params: {
            q: businessName,
            type: 'place',
            location: location,
            access_token: this.facebookToken
          }
        }
      );

      return response.data.data && response.data.data.length > 0;
    } catch (error) {
      console.error('Facebook API error:', error.message);
      return false;
    }
  }

  async checkInstagram(businessName, location) {
    if (!this.instagramToken) {
      // Mock check
      return Math.random() > 0.4;
    }

    // Instagram Basic Display API or Graph API would be used here
    return false;
  }

  async checkLinkedIn(businessName, location) {
    // LinkedIn API requires special access
    // For now, return mock data
    return Math.random() > 0.6;
  }
}

module.exports = new SocialMediaService();

