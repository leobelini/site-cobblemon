import { status } from 'minecraft-server-util';
import { API_CONFIG } from './config';

export const getStatus = async () => {
  try {
    const response = await status(API_CONFIG.SERVER_IP, API_CONFIG.SERVER_PORT,{
      timeout: 30000, // 30 seconds timeout
    });
    return response;
  } catch (error) {
    console.error('Error fetching server status:', error);
    return null;
  }
}