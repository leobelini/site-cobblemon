import { useEffect, useState } from "react";

type ServerPlayersResponse = {
  players?: {
    online?: number;
    list?: Array<string | { name_clean?: string; name_raw?: string }>;
  };
};

type Props = {
  serverIp: string;
};

const avatarUrl = (username: string) =>
  `https://mc-heads.net/avatar/${encodeURIComponent(username)}/64`;

const getPlayerName = (player: string | { name_clean?: string; name_raw?: string }) => {
  if (typeof player === "string") {
    return player;
  }

  return player.name_clean || player.name_raw || "";
};

export default function PlayersSectionClient({ serverIp }: Props) {
  const [players, setPlayers] = useState<string[]>([]);
  const [playersOnline, setPlayersOnline] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await fetch(`https://api.mcstatus.io/v2/status/java/${encodeURIComponent(serverIp)}`, {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          setPlayers([]);
          setPlayersOnline(0);
          setErrorMessage("Servidor offline no momento");
          setLoading(false);
          return;
        }

        const data: ServerPlayersResponse = await response.json();
        const list = Array.isArray(data?.players?.list) ? data.players.list : [];
        const nextPlayers = list
          .map(getPlayerName)
          .filter((name): name is string => typeof name === "string" && name.length > 0)
          .slice(0, 12);
        const count = typeof data?.players?.online === "number" ? data.players.online : nextPlayers.length;

        setPlayers(nextPlayers);
        setPlayersOnline(count);
        setErrorMessage(null);
        setLoading(false);
      } catch {
        setPlayers([]);
        setPlayersOnline(0);
        setErrorMessage("Nao foi possivel consultar jogadores");
        setLoading(false);
      }
    };

    fetchPlayers();
  }, [serverIp]);

  const countLabel =
    playersOnline === 1 ? " jogador no servidor agora mesmo" : " jogadores no servidor agora mesmo";

  const emptyMessage = loading
    ? "Consultando jogadores..."
    : errorMessage ?? "Nenhum jogador online agora";

  return (
    <>
      <p className="font-body text-white/70 text-base sm:text-lg text-center px-2">
        <span className="text-[#4caf50] font-bold">{playersOnline}</span>
        <span>{countLabel}</span>
      </p>

      <div className="players-grid">
        {players.length > 0 ? (
          players.map((name) => (
            <div className="player-card" key={name}>
              <div className="avatar-wrap">
                <img
                  src={avatarUrl(name)}
                  alt={`Avatar de ${name}`}
                  width={48}
                  height={48}
                  className="pixel-avatar"
                  loading="lazy"
                />
                <span className="online-dot" />
              </div>
              <span className="font-press-start text-white text-[0.65rem] sm:text-xs truncate text-left">{name}</span>
            </div>
          ))
        ) : (
          <div className="player-card player-card-placeholder">
            <span className="font-press-start text-white text-[0.65rem] sm:text-xs text-center">{emptyMessage}</span>
          </div>
        )}
      </div>
    </>
  );
}
