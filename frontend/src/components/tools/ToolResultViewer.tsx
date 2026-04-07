import { useState } from "react";
import { motion } from "framer-motion";
import {
  Copy, Download, Share2, Maximize2, Minimize2, Edit3, Check,
  FileText, Code2, Eye
} from "lucide-react";

interface ToolResultViewerProps {
  result: string;
  isCode?: boolean;
}

function extractCodeBlocks(text: string): string[] {
  const regex = /```[\s\S]*?```/g;
  const matches = text.match(regex) || [];
  return matches.map((m) => m.replace(/```\w*\n?/g, "").replace(/```$/g, "").trim());
}

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export default function ToolResultViewer({ result, isCode }: ToolResultViewerProps) {
  const [tab, setTab] = useState<"text" | "code" | "preview">("text");
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState(result);
  const [copied, setCopied] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const codeBlocks = extractCodeBlocks(content);
  const hasCode = isCode || codeBlocks.length > 0;
  const hasHtml = content.includes("<") && content.includes(">");

  const copyAll = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = () => {
    const ext = hasCode ? "html" : "md";
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `result.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareResult = async () => {
    if (navigator.share) {
      await navigator.share({ title: "Masterly AI", text: content });
    } else {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const tabs = [
    { id: "text" as const, label: "نص", icon: FileText },
    ...(hasCode ? [{ id: "code" as const, label: "كود", icon: Code2 }] : []),
    ...(hasHtml ? [{ id: "preview" as const, label: "معاينة", icon: Eye }] : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-card rounded-xl border border-border overflow-hidden ${
        fullscreen ? "fixed inset-0 z-50 rounded-none" : ""
      }`}
    >
      {/* Stats bar */}
      <div className="flex items-center gap-4 px-4 py-2 bg-muted/50 border-b border-border text-xs text-muted-foreground">
        <span>{content.length} حرف</span>
        <span>{countWords(content)} كلمة</span>
        {codeBlocks.length > 0 && <span>{codeBlocks.length} كتل كود</span>}
      </div>

      {/* Tabs + Actions */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <div className="flex gap-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                tab === t.id ? "bg-primary text-white" : "hover:bg-muted"
              }`}
            >
              <t.icon size={14} />
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          <button onClick={() => setEditing(!editing)} className="p-2 rounded-lg hover:bg-muted" title="تعديل">
            <Edit3 size={14} />
          </button>
          <button onClick={copyAll} className="p-2 rounded-lg hover:bg-muted" title="نسخ">
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
          </button>
          <button onClick={downloadFile} className="p-2 rounded-lg hover:bg-muted" title="تحميل">
            <Download size={14} />
          </button>
          <button onClick={shareResult} className="p-2 rounded-lg hover:bg-muted" title="مشاركة">
            <Share2 size={14} />
          </button>
          <button onClick={() => setFullscreen(!fullscreen)} className="p-2 rounded-lg hover:bg-muted" title="شاشة كاملة">
            {fullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={`p-4 overflow-auto ${fullscreen ? "h-[calc(100vh-120px)]" : "max-h-[600px]"}`}>
        {editing ? (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-96 p-4 bg-muted rounded-lg text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-primary/30"
            dir="auto"
          />
        ) : tab === "text" ? (
          <div className="prose prose-sm dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap" dir="auto">
            {content}
          </div>
        ) : tab === "code" ? (
          <div className="space-y-4">
            {codeBlocks.length > 0 ? (
              codeBlocks.map((block, idx) => (
                <div key={idx} className="relative">
                  <button
                    onClick={async () => {
                      await navigator.clipboard.writeText(block);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="absolute top-2 left-2 p-1.5 rounded bg-muted hover:bg-muted-foreground/10 text-xs"
                  >
                    <Copy size={12} />
                  </button>
                  <pre className="bg-muted rounded-lg p-4 overflow-x-auto text-sm font-mono" dir="ltr">
                    <code>{block}</code>
                  </pre>
                </div>
              ))
            ) : (
              <pre className="bg-muted rounded-lg p-4 overflow-x-auto text-sm font-mono" dir="ltr">
                <code>{content}</code>
              </pre>
            )}
          </div>
        ) : (
          <iframe
            srcDoc={`<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>body{font-family:sans-serif;padding:16px;}</style></head><body>${content}</body></html>`}
            className="w-full h-96 bg-white rounded-lg border border-border"
            sandbox="allow-scripts"
            title="معاينة"
          />
        )}
      </div>
    </motion.div>
  );
}
