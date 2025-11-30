const axios = require('axios');

class GoogleMapsService {
  constructor() {
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY;
  }

  async searchBusinesses({ location, businessType, keywords }) {
    if (!this.apiKey) {
      console.warn('Google Maps API key not found, using mock data');
      return this.getMockBusinesses(location);
    }

    try {
      // Use Google Places API Text Search
      const query = `${businessType} ${keywords.join(' ')} in ${location}`;
      const response = await axios.get(
        'https://maps.googleapis.com/maps/api/place/textsearch/json',
        {
          params: {
            query: query,
            key: this.apiKey,
            type: 'establishment'
          }
        }
      );

      if (response.data.results && response.data.results.length > 0) {
        return response.data.results.map(place => ({
          name: place.name,
          address: place.formatted_address,
          location: {
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng
          },
          phone: place.formatted_phone_number || null,
          website: place.website || null,
          placeId: place.place_id,
          rating: place.rating || null,
          types: place.types || []
        }));
      }

      return [];
    } catch (error) {
      console.error('Google Maps API error:', error.message);
      return this.getMockBusinesses(location);
    }
  }

  getMockBusinesses(location) {
    // Mock data for demonstration when API key is not available
    const mockBusinesses = [
      {
        name: 'Chennai Electronics Store',
        address: `123 Main Street, ${location}`,
        location: { lat: 13.0827, lng: 80.2707 },
        phone: '+91-1234567890',
        website: null,
        placeId: 'mock1',
        rating: 4.2,
        types: ['electronics_store', 'store']
      },
      {
        name: 'Local Grocery Shop',
        address: `456 Market Road, ${location}`,
        location: { lat: 13.0827, lng: 80.2707 },
        phone: '+91-9876543210',
        website: 'http://oldwebsite.com',
        placeId: 'mock2',
        rating: 3.8,
        types: ['grocery_store', 'store']
      },
      {
        name: 'Family Restaurant',
        address: `789 Food Street, ${location}`,
        location: { lat: 13.0827, lng: 80.2707 },
        phone: '+91-1122334455',
        website: null,
        placeId: 'mock3',
        rating: 4.5,
        types: ['restaurant', 'food']
      },
      {
        name: 'Fashion Boutique',
        address: `321 Fashion Avenue, ${location}`,
        location: { lat: 13.0827, lng: 80.2707 },
        phone: '+91-5566778899',
        website: 'http://outdated-fashion.com',
        placeId: 'mock4',
        rating: 4.0,
        types: ['clothing_store', 'store']
      },
      {
        name: 'Hardware Store',
        address: `654 Tools Lane, ${location}`,
        location: { lat: 13.0827, lng: 80.2707 },
        phone: '+91-9988776655',
        website: null,
        placeId: 'mock5',
        rating: 3.9,
        types: ['hardware_store', 'store']
      }
    ];

    return mockBusinesses;
  }
}

module.exports = new GoogleMapsService();

