// src/components/GameModal.tsx
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface GameData {
  title: string;
  cover: string;
  rating: string;
  statusLabel: string;
  started: string;
  finished: string;
  blogSlug: string;
  reviewHTML: string;
}

export default function GameModal() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<GameData | null>(null);

  useEffect(() => {
    const onClick = (e: Event) => {
      const btn = (e.target as HTMLElement).closest(".read-more-btn");
      const card = btn?.closest<HTMLElement>(".game-card");
      if (!card) return;

      setData({
        title: card.getAttribute("data-title") ?? "",
        cover: card.getAttribute("data-cover") ?? "",
        rating: card.getAttribute("data-rating") ?? "",
        statusLabel: card.getAttribute("data-status-label") ?? "",
        started: card.getAttribute("data-started") ?? "",
        finished: card.getAttribute("data-finished") ?? "",
        blogSlug: card.getAttribute("data-blog") ?? "",
        reviewHTML: card.querySelector(".game-full-review")?.innerHTML ?? "",
      });
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!data) return null;

  const metaParts = [
    data.statusLabel,
    data.rating ? `⭐ ${data.rating}/10` : "",
    data.started && data.finished
      ? `${data.started} → ${data.finished}`
      : data.started
        ? `Started ${data.started}`
        : "",
  ].filter(Boolean);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-bg border-ink shadow-pop flex max-h-[85vh] w-full flex-col gap-0 overflow-hidden rounded-[20px] border-[3px] p-0 sm:max-w-[640px]">
        <div className="border-ink flex h-48 w-full shrink-0 items-center justify-center overflow-hidden border-b-[3px] bg-[#f1ebff]">
          {data.cover ? (
            <img
              src={data.cover}
              alt={data.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-5xl">🎮</span>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-6">
          <DialogHeader className="mb-4 items-start text-left">
            <DialogTitle className="text-[1.5rem]">{data.title}</DialogTitle>
            <DialogDescription className="flex flex-wrap items-center gap-2 text-[0.82rem] text-[#8a8298]">
              {metaParts.map((p, i) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <span className="text-[#e4e1d8]">·</span>}
                  {p}
                </span>
              ))}
            </DialogDescription>
          </DialogHeader>

          <div
            className="prose prose-sm prose-p:leading-relaxed prose-p:text-[#2c2440] max-w-none"
            dangerouslySetInnerHTML={{ __html: data.reviewHTML }}
          />

          {data.blogSlug && (
            <div className="mt-5 border-t border-dashed border-[#e4e1d8] pt-4">
              <a
                href={`/blog/${data.blogSlug}`}
                className="text-purple hover:text-coral inline-flex items-center gap-2 text-[0.9rem] font-bold transition-colors"
              >
                Read the full blog write-up →
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
