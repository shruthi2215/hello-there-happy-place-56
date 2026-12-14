import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Plus, Send, Sparkles, X } from "lucide-react";

import { AppShell } from "../components/app-shell";

type FlowDraft = {
  name: string;
  keywords: string;
  commentReply: string;
  dmMessage: string;
  includeFollowPrompt: boolean;
};

const emptyDraft: FlowDraft = {
  name: "",
  keywords: "",
  commentReply: "",
  dmMessage: "",
  includeFollowPrompt: true,
};

export const Route = createFileRoute("/automations")({
  head: () => ({
    meta: [
      { title: "Automations — ReplyFlow" },
      { name: "description", content: "Draft a comment-triggered reply and DM flow for your Instagram Reels." },
      { property: "og:title", content: "Automations — ReplyFlow" },
      { property: "og:description", content: "Draft a comment-triggered reply and DM flow for your Instagram Reels." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Automations,
});

function Automations() {
  const [builderOpen, setBuilderOpen] = useState(false);
  const [draft, setDraft] = useState<FlowDraft>(emptyDraft);
  const [preview, setPreview] = useState<FlowDraft | null>(null);

  const updateText = (field: "name" | "keywords" | "commentReply" | "dmMessage", value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const createPreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreview({ ...draft });
    setBuilderOpen(false);
  };

  const editPreview = () => {
    if (preview) setDraft({ ...preview });
    setBuilderOpen(true);
  };

  const keywords = preview?.keywords.split(",").map((keyword) => keyword.trim()).filter(Boolean) ?? [];

  return (
    <AppShell currentPage="automations">
      <div className="page-content automations-page">
        <div className="page-heading-row">
          <div>
            <p className="eyebrow">YOUR INSTAGRAM WORKSPACE</p>
            <h1>Automations</h1>
            <p className="page-subtitle">Comment triggers, public replies, and DMs for your Reels.</p>
          </div>
          <button className="button-primary" type="button" onClick={() => setBuilderOpen(true)}>
            <Plus aria-hidden="true" size={17} /> Create automation
          </button>
        </div>

        <div className="single-account-banner">
          <span className="banner-icon"><Sparkles aria-hidden="true" size={17} /></span>
          <p><strong>One Instagram page, one clear flow.</strong> Add the specific words and message copy you want to use.</p>
          <span className="preview-only-tag">Preview only</span>
        </div>

        {preview ? (
          <section className="flow-preview-card" aria-live="polite">
            <div className="preview-card-header">
              <div className="preview-title-row">
                <span className="flow-icon"><MessageCircle aria-hidden="true" size={19} /></span>
                <div><span className="preview-only-tag">Preview · not active</span><h2>{preview.name}</h2></div>
              </div>
              <button className="button-secondary" type="button" onClick={editPreview}>Edit preview</button>
            </div>
            <div className="preview-flow-grid">
              <div className="preview-step">
                <span className="preview-step-index">WHEN</span>
                <strong>Someone comments on your Reel</strong>
                <div className="keyword-list">{keywords.map((keyword) => <span className="keyword-chip" key={keyword}>{keyword}</span>)}</div>
              </div>
              <div className="preview-connector"><ArrowRight aria-hidden="true" size={18} /></div>
              <div className="preview-step">
                <span className="preview-step-index">PUBLIC REPLY</span>
                <strong className="preview-message">“{preview.commentReply}”</strong>
              </div>
              <div className="preview-connector"><ArrowRight aria-hidden="true" size={18} /></div>
              <div className="preview-step">
                <span className="preview-step-index">PRIVATE DM</span>
                <strong className="preview-message">“{preview.dmMessage}”</strong>
                {preview.includeFollowPrompt && <span className="follow-prompt-note"><Check aria-hidden="true" size={14} /> Include a follow prompt</span>}
              </div>
            </div>
            <div className="preview-warning"><span className="status-dot" /> This is a temporary preview. Nothing is saved, monitored, or sent.</div>
            <button className="preview-clear" type="button" onClick={() => setPreview(null)}><X aria-hidden="true" size={15} /> Clear preview</button>
          </section>
        ) : (
          <section className="empty-automation-card">
            <div className="empty-illustration" aria-hidden="true">
              <div className="empty-bubble bubble-one"><MessageCircle size={19} /></div>
              <div className="empty-bubble bubble-two"><Send size={17} /></div>
              <div className="empty-center"><Sparkles size={25} /></div>
              <span className="empty-orbit orbit-a" />
              <span className="empty-orbit orbit-b" />
            </div>
            <p className="eyebrow">START WITH A REEL</p>
            <h2>Your first automation starts here</h2>
            <p className="empty-copy">Choose the comment words that matter, write your public reply and DM, and preview the flow before anything goes live.</p>
            <button className="button-primary" type="button" onClick={() => setBuilderOpen(true)}>
              <Plus aria-hidden="true" size={17} /> Draft your first flow
            </button>
            <p className="empty-footnote">Drafts are preview-only until an eligible Instagram page is connected.</p>
          </section>
        )}

        <div className="automation-safety-note"><span className="safety-check"><Check aria-hidden="true" size={14} /></span> Nothing will send automatically until you connect your page and enable a finished flow.</div>
      </div>

      {builderOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setBuilderOpen(false)}>
          <section className="builder-dialog" role="dialog" aria-modal="true" aria-labelledby="builder-title">
            <div className="builder-header">
              <div><p className="eyebrow">FLOW PREVIEW</p><h2 id="builder-title">Draft a comment-to-DM flow</h2></div>
              <button className="dialog-close" type="button" onClick={() => setBuilderOpen(false)} aria-label="Close builder"><X aria-hidden="true" size={18} /></button>
            </div>
            <p className="builder-intro">Use your real words. This creates a temporary preview only; it won’t be saved or sent.</p>
            <form className="builder-form" onSubmit={createPreview}>
              <label className="form-field">
                <span>Automation name</span>
                <input required value={draft.name} onChange={(event) => updateText("name", event.target.value)} placeholder="Name this flow" />
              </label>
              <label className="form-field">
                <span>Comment contains</span>
                <input required value={draft.keywords} onChange={(event) => updateText("keywords", event.target.value)} placeholder="Add words or phrases, separated by commas" />
                <small>Only comments with one of your chosen words should trigger this flow.</small>
              </label>
              <label className="form-field">
                <span>Public comment reply</span>
                <textarea required rows={3} value={draft.commentReply} onChange={(event) => updateText("commentReply", event.target.value)} placeholder="Write the reply that appears under their comment" />
              </label>
              <label className="form-field">
                <span>Private DM</span>
                <textarea required rows={3} value={draft.dmMessage} onChange={(event) => updateText("dmMessage", event.target.value)} placeholder="Write the message you want to send privately" />
              </label>
              <label className="follow-toggle">
                <input type="checkbox" checked={draft.includeFollowPrompt} onChange={(event) => setDraft((current) => ({ ...current, includeFollowPrompt: event.target.checked }))} />
                <span className="toggle-visual" aria-hidden="true" />
                <span><strong>Include a follow prompt</strong><small>Ask them to follow your page in the DM.</small></span>
              </label>
              <div className="builder-notice"><span className="status-dot" /> Preview only — no Instagram account is connected and no messages are sent.</div>
              <div className="builder-actions">
                <button className="button-quiet" type="button" onClick={() => setBuilderOpen(false)}>Cancel</button>
                <button className="button-primary" type="submit"><Check aria-hidden="true" size={16} /> Preview flow</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </AppShell>
  );
}