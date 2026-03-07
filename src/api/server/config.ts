export const API_CONFIG = {
  SERVER_IP: import.meta.env.PUBLIC_SERVER_IP || "lsb.duckdns.org",
  SERVER_PORT: Number(import.meta.env.PUBLIC_SERVER_PORT || 25565),
};

export const SERVER_ADDRESS = `${API_CONFIG.SERVER_IP}:${API_CONFIG.SERVER_PORT}`;