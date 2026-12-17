"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface RecommendedArticle {
  slug: string;
  title: string;
  category: string;
  category_name?: string;
  url: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
  recommendedArticles?: RecommendedArticle[];
}

const DEFAULT_WELCOME =
  "Hi! Tell me your headphone brand and model (e.g., Sony WH-1000XM5, Bose QC45, AirPods Max, Sennheiser HD 650, or HyperX Cloud II) and I will match the exact mounting style, cooling gel or sheepskin upgrade, headband wrap, cable, or hard case.";

const INITIAL_SUGGESTIONS = [
  "Best cooling gel ear pads for Sony WH-1000XM5 without hurting ANC?",
  "Are Bose QC35 II and QC45 ear pads interchangeable?",
  "How do I clean AirPods Max mesh cushions safely?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: DEFAULT_WELCOME,
      suggestedOptions: INITIAL_SUGGESTIONS,
    },
  ]);

  const visitorIdRef = useRef<string>("epm-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("epm_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "epm-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("epm_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([
            {
              role: "assistant",
              content: d.config.welcome_message,
              suggestedOptions: INITIAL_SUGGESTIONS,
            },
          ]);
        }
      })
      .catch(() => {});

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function trackArticleClick(art: RecommendedArticle) {
    try {
      await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorIdRef.current,
          article_slug: art.slug,
          article_title: art.title,
          category: art.category,
          target_url: art.url,
          page_url: typeof window !== "undefined" ? window.location.href : "https://earpadmatcher.com/",
        }),
      });
    } catch {
      // ignore click telemetry error
    }
  }

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "https://earpadmatcher.com/",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "I could not reach the advisor right now. Try selecting your headphone brand and model in the EarPadMatcher tool on the page!",
          suggestedOptions: Array.isArray(data?.suggested_options)
            ? data.suggested_options
            : undefined,
          recommendedArticles: Array.isArray(data?.recommended_articles)
            ? data.recommended_articles
            : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment or use the interactive EarPadMatcher finder above.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex max-h-[560px] w-[340px] sm:w-[390px] flex-col overflow-hidden rounded-3xl border border-violet-400/30 bg-[#11141e] shadow-2xl shadow-black/70">
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#161a2c] to-[#1e1733] px-4 py-3.5">
            <div>
              <p className="font-display text-sm font-bold text-white">EarPadMatcher AI Advisor</p>
              <p className="text-[11px] text-violet-300">Headphone Fit &amp; Parts Assistant (Mini)</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-violet-600 text-white"
                      : "border border-white/10 bg-[#181c2a] text-slate-200"
                  }`}
                >
                  {m.content}
                </div>

                {m.recommendedArticles && m.recommendedArticles.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-1.5">
                    {m.recommendedArticles.map((art) => (
                      <a
                        key={art.slug}
                        href={`/${art.slug}`}
                        onClick={() => trackArticleClick(art)}
                        className="block rounded-xl border border-sky-400/25 bg-sky-500/10 px-3 py-2 text-[11px] font-semibold text-sky-200 transition hover:bg-sky-500/20"
                      >
                        Guide: {art.title} →
                      </a>
                    ))}
                  </div>
                )}

                {m.role === "assistant" &&
                  idx === messages.length - 1 &&
                  m.suggestedOptions &&
                  m.suggestedOptions.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.suggestedOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => sendMessage(opt)}
                          className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-left text-[11px] text-violet-200 transition hover:bg-violet-500/25 cursor-pointer"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-[#181c2a] px-3.5 py-2 text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-bounce" />
                Checking compatibility...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#0c0e16] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your headphone model..."
              className="flex-1 rounded-xl border border-white/10 bg-[#151926] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-violet-500 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-violet-400 disabled:opacity-40 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full border border-violet-400/40 bg-gradient-to-r from-violet-600 to-sky-500 px-4 py-3 text-xs font-bold text-white shadow-xl shadow-violet-900/50 transition hover:scale-105 cursor-pointer"
          aria-label="Open EarPadMatcher AI Chat"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
          Ear Pad Fit AI
        </button>
      )}
    </div>
  );
}
