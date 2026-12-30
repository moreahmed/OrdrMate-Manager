import api from '../../../utils/api';
import OnlineEvent from '../../offline-support/OnlineEvent';

export interface Restaurant {
  id: string;
  name: string;
}

export interface RestaurantProfile {
  description: string;
  logoUrl: string;
  coverImageUrl: string;
}

export const restaurantService = {
  getRestaurant: async (restaurantId: string): Promise<Restaurant> => {
    if (OnlineEvent.getInstance().isOnline){
      const response = await api.get(`/Restaurant/${restaurantId}`);
      localStorage.setItem(`restaurant_${restaurantId}`, JSON.stringify(response.data));
      return response.data;
    }

    const localData = localStorage.getItem(`restaurant_${restaurantId}`);
    if (localData) {
      return JSON.parse(localData);
    }
    
    throw new Error('Offline and no local data available');
  },

  getProfile: async (restaurantId: string): Promise<RestaurantProfile> => {
    if (OnlineEvent.getInstance().isOnline){
      const response = await api.get(`/Restaurant/profile/${restaurantId}`);
      localStorage.setItem(`restaurant_profile_${restaurantId}`, JSON.stringify(response.data));
      return response.data;
    }

    const localData = localStorage.getItem(`restaurant_profile_${restaurantId}`);
    if (localData) {
      return JSON.parse(localData);
    }
    
    throw new Error('Offline and no local data available');
  },

  updateProfile: async (restaurantId: string, profile: RestaurantProfile): Promise<void> => {
    await api.put(`/Restaurant/profile/${restaurantId}`, profile);
  }
}; 