import type { IpDetails } from '../types';

const API_BASE = process.env.API_BASE_URL || '';

export const apiClient = {
    async getIpDetails(ip: string): Promise<IpDetails> {
        try {
            const response = await fetch(`${API_BASE}/?ip=${ip}`);

            if (!response.ok) {
                if (response.status === 429) {
                    throw new Error('Rate limit exceeded');
                }
                throw new Error(`API Error: ${response.statusText}`);
            }

            const data = await response.json();
            return data as IpDetails;
        } catch (error) {
            console.error('API Request failed:', error);
            throw error;
        }
    }
};
