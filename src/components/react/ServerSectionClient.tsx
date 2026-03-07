import { useEffect, useState } from "react";

type ServerStatusResponse = {
  online?: boolean;
  latency?: number | null;
};

type Props = {
  serverIp: string;
};

export default function ServerSectionClient({ serverIp }: Props) {
  const [isOnline, setIsOnline] = useState<boolean | null>(null);
  const [copyLabel, setCopyLabel] = useState("Copiar");
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const fetchServerStatus = async () => {
      try {
        const response = await fetch(`https://api.mcstatus.io/v2/status/java/${encodeURIComponent(serverIp)}`, {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          setIsOnline(false);
          return;
        }

        const data: ServerStatusResponse = await response.json();
        setIsOnline(Boolean(data?.online));
      } catch {
        setIsOnline(false);
      }
    };

    fetchServerStatus();
  }, [serverIp]);

  const onCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(serverIp);
      setIsCopied(true);
      setCopyLabel("Copiado!");
      window.setTimeout(() => {
        setIsCopied(false);
        setCopyLabel("Copiar");
      }, 2000);
    } catch {
      setIsCopied(false);
      setCopyLabel("Falhou");
      window.setTimeout(() => {
        setIsCopied(false);
        setCopyLabel("Copiar");
      }, 2000);
    }
  };

  const statusClass =
    isOnline === null ? "status-dot checking" : isOnline ? "status-dot online" : "status-dot offline";
  const statusLabel = isOnline === null ? "Consultando..." : isOnline ? "Servidor Online" : "Servidor Offline";

  return (
    <>
      <div className="ip-box w-full flex flex-col items-stretch justify-between gap-2 px-3 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-4">
        <span className="font-press-start text-white text-xs sm:text-sm truncate text-center sm:text-left">{serverIp}</span>
        <button
          className={`mc-btn-copy font-press-start shrink-0 w-full justify-center sm:w-auto ${isCopied ? "copied" : ""}`}
          aria-label="Copiar IP"
          onClick={onCopyClick}
          type="button"
        >
          {copyLabel}
        </button>
      </div>

      <div className="status-badge flex items-center gap-2">
        <span className={statusClass}></span>
        <span className="font-press-start text-[0.65rem] sm:text-xs text-white">{statusLabel}</span>
      </div>
    </>
  );
}
