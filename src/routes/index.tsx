import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Instagram, MessageCircle, Send, Sparkles } from "lucide-react";

import { AppShell } from "../components/app-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — ReplyFlow" },
      { name: "description", content: "A clear starting point for comment-triggered replies and DMs on one Instagram page." },
      { property: "og:title", content: "Overview — ReplyFlow" },
      { property: "og:description", content: "A clear starting point for comment-triggered replies and DMs on one Instagram page." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <AppShell currentPage="overview">
      <div className="page-content">
        <section className="welcome-grid">
          <div className="welcome-card">
            <div className="eyebrow"><Sparkles aria-hidden="true" size={15} /> YOUR INSTAGRAM WORKSPACE</div>
            <h1>Turn Reel comments into <span>real conversations.</span></h1>
            <p className="welcome-copy">
              Set up a simple flow that replies to the comments you choose, then continues the conversation in DMs.
            </p>
            <div className="welcome-actions">
              <Link className="button-primary" to="/automations">
                Create an automation <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <a className="button-quiet" href="#how-it-works">See how it works</a>
            </div>
            <div className="welcome-footnote"><Check aria-hidden="true" size={15} /> One page. Your rules. Your voice.</div>
          </div>

          <aside className="account-card" aria-label="Instagram connection status">
            <div className="account-card-top">
              <span className="instagram-mark"><Instagram aria-hidden="true" size={23} /></span>
              <span className="status-pill status-offline"><span className="status-dot" /> Not connected</span>
            </div>
            <p className="card-kicker">YOUR INSTAGRAM PAGE</p>
            <h2>One account, all yours.</h2>
            <p className="account-copy">Connect your page when you’re ready. Nothing is being monitored or messaged yet.</p>
            <div className="account-divider" />
            <div className="account-bottom">
              <span><span className="status-dot" /> Waiting for connection</span>
              <span className="lock-note">Private setup</span>
            </div>
          </aside>
        </section>

        <section className="metric-grid" aria-label="Workspace summary">
          <div className="metric-card">
            <span className="metric-icon icon-violet"><MessageCircle aria-hidden="true" size={18} /></span>
            <span className="metric-label">Automations</span>
            <strong>0</strong>
            <span className="metric-note">None set up yet</span>
          </div>
          <div className="metric-card">
            <span className="metric-icon icon-peach"><MessageCircle aria-hidden="true" size={18} /></span>
            <span className="metric-label">Comments replied to</span>
            <strong className="metric-empty">—</strong>
            <span className="metric-note">Available after connecting</span>
          </div>
          <div className="metric-card">
            <span className="metric-icon icon-blue"><Send aria-hidden="true" size={18} /></span>
            <span className="metric-label">DMs sent</span>
            <strong className="metric-empty">—</strong>
            <span className="metric-note">Available after connecting</span>
          </div>
        </section>

        <section className="section-block" id="how-it-works">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A SIMPLE FIRST FLOW</p>
              <h2>From comment to conversation</h2>
              <p>Choose the words that trigger your flow, then write both replies in your own voice.</p>
            </div>
            <Link className="text-link" to="/automations">Open automations <ArrowRight aria-hidden="true" size={15} /></Link>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <span className="step-icon icon-violet"><MessageCircle aria-hidden="true" size={19} /></span>
              <h3>Someone comments</h3>
              <p>A person comments on one of your Reels.</p>
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <span className="step-icon icon-peach"><Sparkles aria-hidden="true" size={19} /></span>
              <h3>Your words match</h3>
              <p>You decide which keywords or phrases should trigger a reply.</p>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <span className="step-icon icon-blue"><Send aria-hidden="true" size={19} /></span>
              <h3>Replies go out</h3>
              <p>Send a public comment reply and a private DM you wrote.</p>
            </article>
          </div>
        </section>

        <section className="bottom-note">
          <div className="note-icon"><Instagram aria-hidden="true" size={19} /></div>
          <div>
            <h2>Only here for your Instagram</h2>
            <p>This workspace is intentionally focused on a single page and the comment-to-DM flow you described.</p>
          </div>
          <Link className="button-secondary" to="/automations">Set up a flow <ArrowRight aria-hidden="true" size={15} /></Link>
        </section>
      </div>
    </AppShell>
  );
}
