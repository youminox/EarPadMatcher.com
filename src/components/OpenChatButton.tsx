"use client";

import { openChat } from "@/lib/chat-constants";

export default function OpenChatButton({
  prompt,
  label = "Ask Ear Pad Fit AI",
  className = "",
}: {
  prompt?: string;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openChat(prompt)}
      className={
        className ||
        "inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/30 hover:text-white cursor-pointer"
      }
    >
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      {label}
    </button>
  );
}
