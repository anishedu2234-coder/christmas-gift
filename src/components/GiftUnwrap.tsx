import { useState } from "react";
import { Check, Printer, RotateCcw, Share2 } from "lucide-react";
import { getCardShareUrl, type ChristmasCard } from "@/src/data/christmas-cards";

interface GiftUnwrapProps {
  card: ChristmasCard;
  onBackToCollection: () => void;
  onDrawAnother?: () => void;
}

export function GiftUnwrap({ card, onBackToCollection, onDrawAnother }: GiftUnwrapProps) {
  const [unwrapped, setUnwrapped] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleUnwrap = () => {
    if (isOpening || unwrapped) return;
    setIsOpening(true);
    window.setTimeout(() => {
      setIsOpening(false);
      setUnwrapped(true);
    }, 520);
  };

  const handleShare = async () => {
    const url = getCardShareUrl(card.id);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  // Isolated image-only print (only the card template image, no website chrome/text)
  const handlePrint = () => {
    const printFrame = document.createElement("iframe");
    printFrame.style.position = "fixed";
    printFrame.style.right = "0";
    printFrame.style.bottom = "0";
    printFrame.style.width = "0";
    printFrame.style.height = "0";
    printFrame.style.border = "0";
    document.body.appendChild(printFrame);

    const doc = printFrame.contentWindow?.document;
    if (!doc) return;
    doc.open();
    doc.write(`<!DOCTYPE html>
<html>
<head>
  <title>${card.title}</title>
  <style>
    @page { margin: 0; }
    html, body { margin: 0; padding: 0; width: 100%; height: 100%; background: #fff; display: flex; align-items: center; justify-content: center; }
    img { display: block; max-width: 100%; max-height: 100vh; width: auto; height: auto; object-fit: contain; }
  </style>
</head>
<body><img src="${card.src}" alt="" /></body>
</html>`);
    doc.close();

    const frameImg = doc.querySelector("img");
    const triggerPrint = () => {
      printFrame.contentWindow?.focus();
      printFrame.contentWindow?.print();
      window.setTimeout(() => printFrame.remove(), 1000);
    };
    if (frameImg?.complete) triggerPrint();
    else if (frameImg) frameImg.onload = triggerPrint;
  };

  return (
    <section className="flex min-h-svh items-center justify-center bg-[#244B38] px-4 py-12 text-[#FAF2E3]">
      <div className="mx-auto w-full max-w-4xl">
        {!unwrapped ? (
          <div className="flex flex-col items-center text-center">
            <span className="mb-3 inline-block rounded-full bg-[#D6A64A] px-4 py-1.5 text-xs font-extrabold tracking-[0.12em] text-[#244B38] uppercase">
              Special Delivery &middot; Dec 25
            </span>
            <h1 className="font-display text-4xl leading-tight font-extrabold tracking-tight md:text-6xl">
              A Christmas Gift for You
            </h1>
            <p className="mt-3 max-w-md text-base text-[#A9C9D1]">
              Tied in gold ribbon and crimson paper. Pull the bow to reveal your holiday card.
            </p>

            <button
              type="button"
              onClick={handleUnwrap}
              className={`group mt-10 flex flex-col items-center gap-6 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#D6A64A] ${isOpening ? "pointer-events-none" : "cursor-pointer"}`}
              aria-label="Unwrap Your Gift"
            >
              <div
                className={`relative h-56 w-68 rounded-[10px] border-2 border-[#D6A64A]/70 bg-[#B83B36] shadow-2xl transition-all duration-500 ${
                  isOpening ? "scale-90 opacity-0" : "group-hover:-translate-y-2 group-hover:-rotate-1"
                }`}
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(250,242,227,0.08) 0 2px, transparent 2px 12px), repeating-linear-gradient(-45deg, rgba(36,75,56,0.18) 0 2px, transparent 2px 12px)"
                }}
              >
                {/* Gold Ribbons */}
                <div
                  className={`absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-[#D6A64A] transition-transform duration-300 ${
                    isOpening ? "scale-y-0" : ""
                  }`}
                />
                <div
                  className={`absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-[#D6A64A] transition-transform duration-300 ${
                    isOpening ? "scale-x-0" : ""
                  }`}
                />
                {/* Bow */}
                <div
                  className={`absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-300 ${
                    isOpening ? "scale-125 opacity-0" : ""
                  }`}
                >
                  <span className="h-8 w-9 -rotate-12 rounded-full border-[6px] border-[#E4BA66] bg-[#D6A64A]/30" />
                  <span className="z-10 -mx-2 h-5 w-5 rounded-sm bg-[#E4BA66]" />
                  <span className="h-8 w-9 rotate-12 rounded-full border-[6px] border-[#E4BA66] bg-[#D6A64A]/30" />
                </div>
                <span className="font-expressive absolute right-4 bottom-4 rotate-6 rounded-[5px] bg-[#FAF2E3] px-3 py-1 text-sm italic text-[#244B38] shadow">
                  For You
                </span>
              </div>

              <span className="inline-flex h-[52px] items-center rounded-full bg-[#B83B36] px-8 text-xs font-extrabold tracking-[0.12em] text-[#FAF2E3] uppercase shadow-lg transition-colors group-hover:bg-[#D34C43]">
                Unwrap Your Gift
              </span>
            </button>
          </div>
        ) : (
          <div className="rounded-[18px] bg-[#FAF2E3] p-6 text-[#244B38] shadow-2xl md:p-8">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="overflow-hidden rounded-[10px] border border-[#244B38]/15 bg-white">
                <img src={card.src} alt={card.alt} className="block h-auto w-full" />
              </div>

              <div>
                <span className="inline-block text-xs font-extrabold tracking-[0.12em] text-[#B83B36] uppercase">
                  Holiday Keepsake
                </span>
                <h1 className="font-display mt-2 text-3xl leading-tight font-extrabold tracking-tight md:text-4xl">
                  {card.title}
                </h1>
                <p className="font-expressive mt-4 text-xl leading-relaxed italic text-[#244B38]/90">
                  &ldquo;{card.wish}&rdquo;
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#B83B36] px-6 text-xs font-extrabold tracking-[0.12em] text-[#FAF2E3] uppercase transition-colors hover:bg-[#D34C43]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                    <span>{copied ? "Link copied!" : "Share Link"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#244B38] px-6 text-xs font-extrabold tracking-[0.12em] text-[#FAF2E3] uppercase transition-colors hover:bg-[#1B392A]"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Print Keepsake</span>
                  </button>

                  {onDrawAnother && (
                    <button
                      type="button"
                      onClick={() => {
                        setUnwrapped(false);
                        onDrawAnother();
                      }}
                      className="inline-flex h-12 items-center gap-2 rounded-full border border-[#244B38]/30 px-5 text-xs font-extrabold tracking-[0.12em] text-[#244B38] uppercase transition-colors hover:border-[#B83B36] hover:text-[#B83B36]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Another Gift</span>
                    </button>
                  )}
                </div>

                <div className="mt-6 border-t border-[#244B38]/15 pt-4">
                  <button
                    type="button"
                    onClick={onBackToCollection}
                    className="text-sm font-semibold text-[#244B38] underline underline-offset-4 hover:text-[#B83B36]"
                  >
                    &larr; Back to Card Collection
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
