import type { APIRoute } from "astro";
import { API_CONFIG } from "../../api/server/config";
import { getStatus } from "../../api/server/getStatus";

export const GET: APIRoute = async () => {
  const serverStatus = await getStatus();
  const ping = serverStatus?.roundTripLatency ?? null;
  const pingMs = typeof ping === "number" ? Math.round(ping) : null;
  const players =
    serverStatus?.players?.sample?.map((player) => player.name).slice(0, 12) ?? [];
  const playersOnline =
    typeof serverStatus?.players?.online === "number"
      ? serverStatus.players.online
      : players.length;

  return new Response(
    JSON.stringify({
      online: !!serverStatus,
      pingMs,
      serverIp: `${API_CONFIG.SERVER_IP}:${API_CONFIG.SERVER_PORT}`,
      players,
      playersOnline,
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
};
