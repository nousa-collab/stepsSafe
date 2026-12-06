import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { QrCode, Download, Copy, Check, X, Link2 } from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const FALLBACK_PUBLIC_URL =
  "https://ais-pre-z3n66yt3mdoq7ojerdjtgt-913648823998.europe-west2.run.app";

const QR_CUSTOM_URL_KEY = "safestep_qr_custom_url";

function getDefaultSiteUrl(): string {
  if (typeof window === "undefined") return FALLBACK_PUBLIC_URL;
  const { origin, hostname } = window.location;
  // If already deployed on a custom domain (not AI Studio preview/dev), use it directly
  if (
    hostname &&
    !hostname.startsWith("ais-dev-") &&
    !hostname.includes("localhost") &&
    !hostname.startsWith("127.0.0.1")
  ) {
    return origin;
  }
  return FALLBACK_PUBLIC_URL;
}

interface QrCodeShareProps {
  variant?: "card" | "modal";
  onClose?: () => void;
}

export function QrCodeShare({ variant = "card", onClose }: QrCodeShareProps) {
  const defaultSiteUrl = getDefaultSiteUrl();
  const currentUrl =
    typeof window !== "undefined" ? window.location.href : defaultSiteUrl;

  const [savedCustomUrl, setSavedCustomUrl] = useLocalStorage<string>(
    QR_CUSTOM_URL_KEY,
    ""
  );
  const [targetType, setTargetType] = useState<"site" | "current">("site");
  const [showUrlEditor, setShowUrlEditor] = useState(false);
  const [urlDraft, setUrlDraft] = useState(savedCustomUrl || defaultSiteUrl);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const activeUrl =
    targetType === "site"
      ? savedCustomUrl.trim() || defaultSiteUrl
      : currentUrl;

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(activeUrl, {
      width: 260,
      margin: 2,
      errorCorrectionLevel: "M",
      color: {
        dark: "#20333D",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl("");
      });

    return () => {
      cancelled = true;
    };
  }, [activeUrl]);

  useEffect(() => {
    if (variant !== "modal") return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [variant, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = "safestep-qrcode.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveCustomUrl = () => {
    const trimmed = urlDraft.trim();
    if (!trimmed) {
      setSavedCustomUrl("");
      setUrlDraft(defaultSiteUrl);
    } else {
      const normalized = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
      setSavedCustomUrl(normalized);
      setUrlDraft(normalized);
    }
    setTargetType("site");
    setShowUrlEditor(false);
  };

  const content = (
    <div
      className={`bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_12px_36px_-10px_rgba(32,51,61,0.14)] overflow-hidden w-full ${
        variant === "modal" ? "max-w-md max-h-[92vh] overflow-y-auto" : ""
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="bg-[#DFF3EC] border-b border-[#B5E2D4] px-6 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-[10px] bg-[#239B8B] text-white flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-[#145C52]">
              Accès mobile SafeStep
            </h2>
          </div>
        </div>

        {variant === "modal" && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre QR Code"
            className="min-w-[40px] min-h-[40px] rounded-[10px] bg-white/80 hover:bg-white text-[#145C52] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="p-6 space-y-5">
        <p className="text-base text-[#4A5D68]">
          Scannez ce code avec votre téléphone pour ouvrir votre espace
          SafeStep directement.
        </p>

        {/* Destination selector */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTargetType("site")}
            className={`min-h-[44px] px-3 py-2 rounded-[10px] text-sm font-semibold transition-colors cursor-pointer ${
              targetType === "site"
                ? "bg-[#239B8B] text-white"
                : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
            }`}
          >
            Accueil du site
          </button>
          <button
            type="button"
            onClick={() => setTargetType("current")}
            className={`min-h-[44px] px-3 py-2 rounded-[10px] text-sm font-semibold transition-colors cursor-pointer ${
              targetType === "current"
                ? "bg-[#239B8B] text-white"
                : "bg-[#F8FAF9] text-[#20333D] border border-[#DDE7E3] hover:bg-[#DFF3EC]"
            }`}
          >
            Page actuelle
          </button>
        </div>

        {/* QR Code Image Frame */}
        <div className="flex flex-col items-center justify-center p-5 rounded-[14px] bg-[#F8FAF9] border border-[#DDE7E3]">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="QR code d'accès à SafeStep"
              width={240}
              height={240}
              className="w-56 h-56 rounded-[10px] bg-white p-2 border border-[#DDE7E3]"
            />
          ) : (
            <div className="w-56 h-56 rounded-[10px] bg-white border border-[#DDE7E3] flex items-center justify-center text-sm text-[#4A5D68]">
              Génération du QR code...
            </div>
          )}
        </div>

        {/* Optional Custom Domain / Short Link Editor */}
        {!showUrlEditor ? (
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-[#4A5D68] truncate">
              {savedCustomUrl
                ? `Lien configuré : ${savedCustomUrl}`
                : "Lien du site prêt à scanner"}
            </span>
            <button
              type="button"
              onClick={() => {
                setUrlDraft(savedCustomUrl || defaultSiteUrl);
                setShowUrlEditor(true);
              }}
              className="font-semibold text-[#239B8B] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <Link2 className="w-4 h-4" aria-hidden="true" />
              <span>Personnaliser le lien</span>
            </button>
          </div>
        ) : (
          <div className="rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] p-4 space-y-3">
            <label
              htmlFor={`qr-url-input-${variant}`}
              className="block text-sm font-semibold text-[#20333D]"
            >
              Nom de domaine ou lien raccourci
            </label>
            <input
              id={`qr-url-input-${variant}`}
              type="url"
              value={urlDraft}
              onChange={(e) => setUrlDraft(e.target.value)}
              placeholder="https://safestep.fr"
              className="w-full min-h-[44px] px-3.5 rounded-[10px] border border-[#DDE7E3] bg-white text-sm text-[#20333D]"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveCustomUrl}
                className="min-h-[40px] px-4 rounded-[10px] bg-[#239B8B] text-white text-sm font-semibold cursor-pointer"
              >
                Appliquer
              </button>
              <button
                type="button"
                onClick={() => setShowUrlEditor(false)}
                className="min-h-[40px] px-4 rounded-[10px] border border-[#DDE7E3] bg-white text-[#20333D] text-sm font-semibold cursor-pointer"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownload}
            disabled={!qrDataUrl}
            className="min-h-[48px] px-4 py-2.5 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Télécharger PNG</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[48px] px-4 py-2.5 rounded-[12px] border border-[#DDE7E3] bg-white hover:bg-[#DFF3EC] text-[#20333D] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
                <span>Lien copié</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#239B8B]" aria-hidden="true" />
                <span>Copier le lien</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  if (variant === "modal") {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#20333D]/55 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label="QR Code d'accès au site SafeStep"
        onClick={onClose}
      >
        {content}
      </div>
    );
  }

  return content;
}
