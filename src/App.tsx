import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Lightbulb, Share2, X } from "lucide-react";
import { InfiniteGallery, type GalleryItem } from "@/components/ui/infinite-gallery";
import { CHRISTMAS_CARDS, getCardById, getCardShareUrl } from "@/src/data/christmas-cards";
import { GiftUnwrap } from "@/src/components/GiftUnwrap";

type Route =
  | { view: "home" }
  | { view: "gift" }
  | { view: "card"; cardId: string };

function parseRoute(pathname: string, search: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/gift") return { view: "gift" };
  if (clean.startsWith("/card/")) {
    const cardId = clean.slice("/card/".length);
    return { view: "card", cardId };
  }
  const params = new URLSearchParams(search);
  const queryCard = params.get("card");
  if (queryCard && getCardById(queryCard)) {
    return { view: "card", cardId: queryCard };
  }
  return { view: "home" };
}

/**
 * Subtle drifting golden dust motes rendered underneath the darkness mask,
 * so they shimmer into view only inside the spotlight cone (or when the lamp is on).
 */
function DustMotesCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const motes = Array.from({ length: 38 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.15 - Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.18 + Math.random() * 0.32
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.phase += 0.015;
        m.x += m.vx + Math.sin(m.phase) * 0.18;
        m.y += m.vy;
        if (m.y < -6) {
          m.y = canvas.height + 6;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -6) m.x = canvas.width + 6;
        if (m.x > canvas.width + 6) m.x = -6;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 188, 107, ${m.alpha * (0.7 + 0.3 * Math.sin(m.phase * 1.5))})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  if (!active) return null;
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 h-full w-full" />;
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.pathname, window.location.search));
  const [lampOn, setLampOn] = useState(false);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [giftIndex, setGiftIndex] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef({
    tx: 0,
    ty: 0,
    cx: 0,
    cy: 0,
    radius: 245,
    targetRadius: 245,
    raf: 0,
    initialized: false
  });

  useEffect(() => {
    const onPopState = () => setRoute(parseRoute(window.location.pathname, window.location.search));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const stepSpotlight = useCallback(() => {
    const el = stageRef.current;
    const s = spotRef.current;
    if (!el) {
      s.raf = 0;
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reduced ? 1 : 0.14;

    s.cx += (s.tx - s.cx) * ease;
    s.cy += (s.ty - s.cy) * ease;
    s.radius += (s.targetRadius - s.radius) * 0.1;
    s.targetRadius += (245 - s.targetRadius) * 0.08;

    el.style.setProperty("--mx", `${s.cx.toFixed(1)}px`);
    el.style.setProperty("--my", `${s.cy.toFixed(1)}px`);
    el.style.setProperty("--sr", `${s.radius.toFixed(1)}px`);

    const moving =
      Math.abs(s.tx - s.cx) > 0.35 ||
      Math.abs(s.ty - s.cy) > 0.35 ||
      Math.abs(s.targetRadius - s.radius) > 0.5;

    if (moving) {
      s.raf = requestAnimationFrame(stepSpotlight);
    } else {
      s.raf = 0;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (spotRef.current.raf) cancelAnimationFrame(spotRef.current.raf);
    };
  }, []);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(parseRoute(path, ""));
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleOpenChange = useCallback((open: boolean) => {
    setIsCardOpen(open);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const s = spotRef.current;

    if (!s.initialized) {
      s.cx = x;
      s.cy = y;
      s.initialized = true;
    } else {
      const speed = Math.hypot(x - s.tx, y - s.ty);
      s.targetRadius = Math.min(330, 245 + speed * 1.4);
    }

    s.tx = x;
    s.ty = y;
    if (!pointerActive) setPointerActive(true);
    if (!s.raf) s.raf = requestAnimationFrame(stepSpotlight);
  };

  const handlePointerLeave = () => {
    setPointerActive(false);
    spotRef.current.initialized = false;
  };

  const galleryItems: GalleryItem[] = useMemo(
    () =>
      CHRISTMAS_CARDS.map((card) => ({
        id: card.id,
        title: card.title,
        alt: card.alt,
        src: card.src
      })),
    []
  );

  const handleCopyLink = async (cardId: string) => {
    const url = getCardShareUrl(cardId);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(cardId);
      window.setTimeout(() => setCopiedId((curr) => (curr === cardId ? null : curr)), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const activeRecipientCard =
    route.view === "card"
      ? getCardById(route.cardId) ?? CHRISTMAS_CARDS[0]
      : CHRISTMAS_CARDS[giftIndex % CHRISTMAS_CARDS.length];

  const showWholeGallery = lampOn || isCardOpen;

  return (
    <div className="min-h-svh bg-[#070909] text-[#FAF2E3]">
      {/* HOME: Dark Full-Viewport InfiniteGallery with Cinematic Spotlight & Floating Lamp */}
      {route.view === "home" && (
        <main
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative h-svh w-full overflow-hidden bg-[#070909]"
        >
          <InfiniteGallery
            items={galleryItems}
            tile={300}
            gap={28}
            bend={0.6}
            radius={14}
            onOpenChange={handleOpenChange}
            className="h-svh w-full bg-[#070909]"
            renderOverlay={(item, idx, close) => {
              const cardId = item.id ?? CHRISTMAS_CARDS[0].id;
              const isCopied = copiedId === cardId;
              const edition = String(idx + 1).padStart(2, "0");
              return (
                <div className="pointer-events-auto mx-auto flex max-w-6xl flex-col justify-between gap-6 border-t border-[#FAF2E3]/15 pt-5 md:flex-row md:items-end">
                  <div className="min-w-0">
                    <p className="font-expressive text-sm tracking-wide italic text-[#D6A64A]">
                      Holiday Keepsake &middot; Plate {edition}
                    </p>
                    <h2 className="font-display mt-1 text-3xl leading-[0.95] font-extrabold tracking-tight text-[#FAF2E3] md:text-5xl">
                      {item.title ?? item.alt}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(cardId)}
                      className={`inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border px-5 text-xs font-semibold tracking-[0.12em] uppercase backdrop-blur-md transition-all duration-300 ${
                        isCopied
                          ? "border-[#D6A64A] bg-[#D6A64A]/20 text-[#FAF2E3]"
                          : "border-[#FAF2E3]/25 bg-[#0d1211]/70 text-[#FAF2E3]/90 hover:border-[#D6A64A]/70 hover:bg-[#FAF2E3]/10 hover:text-[#FAF2E3]"
                      }`}
                      aria-label={`Copy share link for ${item.title ?? item.alt}`}
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[#D6A64A]" />
                      ) : (
                        <Share2 className="h-3.5 w-3.5 text-[#D6A64A]" />
                      )}
                      <span>{isCopied ? "Link copied!" : "Share"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate(`/card/${cardId}`)}
                      className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#E5BC6B] to-[#C89B42] px-6 text-xs font-extrabold tracking-[0.12em] text-[#142B28] uppercase shadow-[0_8px_24px_rgba(214,166,74,0.28)] transition-all duration-300 hover:brightness-105"
                    >
                      <span>Open Card</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={close}
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FAF2E3]/20 bg-[#0d1211]/60 text-[#FAF2E3]/80 backdrop-blur-md transition-all duration-300 hover:border-[#FAF2E3]/50 hover:bg-[#FAF2E3]/10 hover:text-[#FAF2E3]"
                      aria-label="Close expanded card preview"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            }}
          />

          {/* Volumetric Dust Motes (visible inside spotlight or when lamp is on) */}
          <DustMotesCanvas active={true} />

          {/* Warm Candlelight Core Bloom */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-15 transition-opacity duration-500"
            style={{
              opacity: !showWholeGallery && pointerActive ? 1 : 0,
              background:
                "radial-gradient(circle calc(var(--sr, 245px) * 0.9) at var(--mx, 50%) var(--my, 50%), rgba(255, 224, 166, 0.11) 0%, rgba(214, 166, 74, 0.04) 45%, transparent 75%)"
            }}
          />

          {/* Optical Penumbra Darkness Mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-700 ease-out"
            style={{
              opacity: showWholeGallery ? 0 : 1,
              background: pointerActive
                ? "radial-gradient(circle var(--sr, 245px) at var(--mx, 50%) var(--my, 50%), rgba(7, 9, 9, 0) 0%, rgba(7, 9, 9, 0.16) 28%, rgba(7, 9, 9, 0.7) 56%, rgba(7, 9, 9, 0.95) 80%, rgba(7, 9, 9, 0.996) 100%)"
                : "rgba(7, 9, 9, 0.996)"
            }}
          />

          {/* Floating Circular Interactive Lamp Toggle */}
          {!isCardOpen && (
            <button
              type="button"
              onClick={() => setLampOn((on) => !on)}
              aria-pressed={lampOn}
              aria-label={lampOn ? "Turn gallery lamp off" : "Turn gallery lamp on"}
              title={lampOn ? "Turn lamp off (spotlight mode)" : "Turn lamp on (reveal whole gallery)"}
              className={`fixed right-6 bottom-6 z-30 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6A64A] ${
                lampOn
                  ? "border-[#E5BC6B] bg-gradient-to-b from-[#E5BC6B] to-[#C89B42] text-[#142B28] shadow-[0_0_34px_rgba(214,166,74,0.6)] hover:scale-105"
                  : "border-[#FAF2E3]/25 bg-[#121716]/90 text-[#FAF2E3] shadow-lg hover:scale-105 hover:border-[#D6A64A] hover:text-[#D6A64A]"
              }`}
            >
              <Lightbulb className="h-6 w-6" />
            </button>
          )}
        </main>
      )}

      {/* GIFT & INDIVIDUAL CARD RECIPIENT EXPERIENCE (/gift and /card/:id) */}
      {(route.view === "gift" || route.view === "card") && (
        <main>
          <GiftUnwrap
            key={activeRecipientCard.id}
            card={activeRecipientCard}
            onBackToCollection={() => navigate("/")}
            onDrawAnother={
              route.view === "gift"
                ? () => setGiftIndex((i) => (i + 1) % CHRISTMAS_CARDS.length)
                : undefined
            }
          />
        </main>
      )}
    </div>
  );
}
