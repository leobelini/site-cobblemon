export const API_CONFIG = {
  SERVER_IP: import.meta.env.SERVER_IP || process.env.SERVER_IP || 'lsb.duckdns.org',
  SERVER_PORT: Number(import.meta.env.SERVER_PORT || process.env.SERVER_PORT || 25565),
};