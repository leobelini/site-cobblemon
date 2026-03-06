import { useEffect, useState } from "react";

type ServerPlayersResponse = {
  players?: string[];
  playersOnline?: number;
};

const avatarUrl = (username: string) =>
  `https://mc-heads.net/avatar/${encodeURIComponent(username)}/64`;

export default function PlayersSectionClient() {
  const [players, setPlayers] = useState<string[]>([]);
  const [playersOnline, setPlayersOnline] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await fetch("/api/server-status", {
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
        const nextPlayers = Array.isArray(data?.players)
          ? data.players.filter((name): name is string => typeof name === "string")
          : [];
        const count =
          typeof data?.playersOnline === "number" ? data.playersOnline : nextPlayers.length;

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
  }, []);

  const countLabel =
    playersOnline === 1 ? " jogador no servidor agora mesmo" : " jogadores no servidor agora mesmo";

  const emptyMessage = loading
    ? "Consultando jogadores..."
    : errorMessage ?? "Nenhum jogador online agora";

  return (
    <>
      <p className="font-body text-white/70 text-lg">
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
              <span className="font-press-start text-white text-xs truncate text-left">{name}</span>
            </div>
          ))
        ) : (
          <div className="player-card player-card-placeholder">
            <span className="font-press-start text-white text-xs">{emptyMessage}</span>
          </div>
        )}
      </div>
    </>
  );
}
