import './App.css';

function App() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="nav-logo">
          <div className="logo-mark">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l4 4 6-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          Flowly
        </div>
        <ul className="nav-links">
          <li><a href="#">Product</a></li>
          <li><a href="#">Solutions</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#">Docs</a></li>
          <li><a href="#" className="nav-cta">Get started</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        {/* LEFT */}
        <div className="hero-left">
          <div className="badge"><span className="badge-dot"></span> Now with AI-powered insights</div>

          <h1>
            Ship faster.<br/>
            Collaborate <span className="hl">smarter.</span><br/>
            Scale with ease.
          </h1>

          <p className="hero-sub">
            Flowly brings your team's work into one unified workspace — tasks, docs, and analytics — so you can focus on building what matters most.
          </p>

          <div className="cta-row">
            <button className="btn-primary">
              Start for free
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="#0D1B24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="#fff" stroke="none"/></svg>
              Watch demo
            </button>
          </div>

          <div className="social-proof">
            <div className="avatars">
              <div className="avatar av1">JK</div>
              <div className="avatar av2">MS</div>
              <div className="avatar av3">AL</div>
              <div className="avatar av4">NP</div>
            </div>
            <div>
              <div className="stars">
                <span className="star">★</span>
                <span className="star">★</span>
                <span className="star">★</span>
                <span className="star">★</span>
                <span className="star">★</span>
              </div>
              <div className="proof-text"><strong>12,000+ teams</strong> already using Flowly</div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          <div className="glow-wrap">
            <div className="glow-mint"></div>
            <div className="glow-blue"></div>
          </div>

          {/* Floating card 1 — Mint */}
          <div className="fc1">
            <div className="fc-icon">📈</div>
            <div>
              <div className="fc-label">Revenue this month</div>
              <div className="fc-val">+24.6%</div>
            </div>
          </div>

          {/* Floating card 2 — Blue */}
          <div className="fc2">
            <div className="fc2-title">Integrations active</div>
            <div className="chip-row">
              <span className="chip">Slack</span>
              <span className="chip">GitHub</span>
              <span className="chip">Notion</span>
            </div>
          </div>

          <div className="product-frame">
            <div className="frame-bar">
              <div className="fdot d-r"></div><div className="fdot d-y"></div><div className="fdot d-g"></div>
              <div className="frame-url">app.flowly.io/dashboard</div>
            </div>

            <div className="frame-body">
              {/* Sidebar */}
              <div className="sidebar">
                <div className="sb-logo">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l4 4 6-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div className="sb-item active">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                </div>
                <div className="sb-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                </div>
                <div className="sb-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                </div>
                <div className="sb-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                </div>
              </div>

              {/* Main content */}
              <div className="dash-content">
                <div className="dash-header">
                  <div className="dash-title">Dashboard</div>
                  <div className="dash-date">May 2026</div>
                </div>

                <div className="stat-row">
                  <div className="stat-card">
                    <div className="stat-label">Tasks done</div>
                    <div className="stat-value">142</div>
                    <div className="stat-change ch-mint">↑ 18% this week</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Projects</div>
                    <div className="stat-value">9</div>
                    <div className="stat-change ch-blue">↑ 3 new</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-label">Members</div>
                    <div className="stat-value">24</div>
                    <div className="stat-change ch-mint">↑ 2 joined</div>
                  </div>
                </div>

                <div className="chart-wrap">
                  <div className="chart-top">
                    <div className="chart-title">Weekly output</div>
                    <div className="chart-val">↑ 32%</div>
                  </div>
                  <div className="bars">
                    <div className="bar-wrap"><div className="bar" style={{height: '34px'}}></div><span className="bar-tick">M</span></div>
                    <div className="bar-wrap"><div className="bar md" style={{height: '50px'}}></div><span className="bar-tick">T</span></div>
                    <div className="bar-wrap"><div className="bar hi" style={{height: '66px'}}></div><span className="bar-tick">W</span></div>
                    <div className="bar-wrap"><div className="bar" style={{height: '44px'}}></div><span className="bar-tick">T</span></div>
                    <div className="bar-wrap"><div className="bar hi" style={{height: '56px'}}></div><span className="bar-tick">F</span></div>
                    <div className="bar-wrap"><div className="bar md" style={{height: '38px'}}></div><span className="bar-tick">S</span></div>
                    <div className="bar-wrap"><div className="bar" style={{height: '18px'}}></div><span className="bar-tick">S</span></div>
                  </div>
                </div>

                <div className="task-wrap">
                  <div className="task-hdr">
                    <div className="task-hdr-label">Tasks</div>
                    <div className="task-hdr-count">4 total</div>
                  </div>
                  <div className="task-row">
                    <div className="task-check done"><div className="tick"></div></div>
                    <span className="task-text done">Finalize Q3 design system</span>
                    <span className="tag t-done">Done</span>
                  </div>
                  <div className="task-row">
                    <div className="task-check done"><div className="tick"></div></div>
                    <span className="task-text done">API integration review</span>
                    <span className="tag t-done">Done</span>
                  </div>
                  <div className="task-row">
                    <div className="task-check"></div>
                    <span className="task-text">Launch beta onboarding flow</span>
                    <span className="tag t-prog">In progress</span>
                  </div>
                  <div className="task-row">
                    <div className="task-check"></div>
                    <span className="task-text">Write docs for v2 endpoints</span>
                    <span className="tag t-rev">Review</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default App;
