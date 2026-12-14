import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Instagram, LayoutDashboard, MessageSquareText, X } from "lucide-react";

type AppShellProps = {
  currentPage: "overview" | "automations";
  children: ReactNode;
};

export function AppShell({ currentPage, children }: AppShellProps) {
  const [connectOpen, setConnectOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand-row">
          <Link className="brand-word" to="/" aria-label="ReplyFlow overview">
            reply<span>flow</span>
          </Link>
          <span className="brand-dot" aria-hidden="true" />
        </div>
        <div className="workspace-chip">
          <span className="workspace-avatar">IG</span>
          <span className="workspace-copy"><strong>Personal workspace</strong><small>One Instagram page</small></span>
        </div>

        <nav className="primary-nav" aria-label="Main navigation">
          <p className="nav-caption">WORKSPACE</p>
          <Link className={currentPage === "overview" ? "nav-link is-active" : "nav-link"} to="/">
            <LayoutDashboard aria-hidden="true" size={18} /> Overview
          </Link>
          <Link className={currentPage === "automations" ? "nav-link is-active" : "nav-link"} to="/automations">
            <MessageSquareText aria-hidden="true" size={18} /> Automations
          </Link>
        </nav>

        <div className="sidebar-spacer" />
        <div className="sidebar-account">
          <div className="sidebar-account-icon"><Instagram aria-hidden="true" size={18} /></div>
          <div className="sidebar-account-copy"><strong>Instagram</strong><span><i className="status-dot" /> Not connected</span></div>
          <button className="sidebar-connect" type="button" onClick={() => setConnectOpen(true)} aria-label="Learn about connecting Instagram">+</button>
        </div>
        <p className="sidebar-footer">Made for one page, yours.</p>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-context"><span className="topbar-dot" /> Personal workspace <span className="topbar-separator">/</span> Instagram</div>
          <button className="button-connect" type="button" onClick={() => setConnectOpen(true)}>
            <Instagram aria-hidden="true" size={16} /> Connect Instagram
          </button>
        </header>
        <main>{children}</main>
      </div>

      {connectOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setConnectOpen(false)}>
          <section className="info-dialog" role="dialog" aria-modal="true" aria-labelledby="connect-dialog-title">
            <button className="dialog-close" type="button" onClick={() => setConnectOpen(false)} aria-label="Close dialog">
              <X aria-hidden="true" size={18} />
            </button>
            <span className="dialog-icon"><Instagram aria-hidden="true" size={22} /></span>
            <p className="eyebrow">INSTAGRAM CONNECTION</p>
            <h2 id="connect-dialog-title">Your page isn’t connected yet.</h2>
            <p>We’ll turn on comment monitoring and DMs after we confirm your account type and agree on the exact words and replies. Until then, nothing runs.</p>
            <div className="dialog-status"><span className="status-dot" /> No Instagram account is linked</div>
            <button className="button-primary dialog-action" type="button" onClick={() => setConnectOpen(false)}>Got it</button>
          </section>
        </div>
      )}
    </div>
  );
}