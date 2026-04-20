export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center font-bold text-background text-sm">
              A
            </div>
            <span className="text-lg font-semibold tracking-tight">
              AgentPay
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#apis" className="hover:text-foreground transition-colors">APIs</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#get-started"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-accent to-accent-2 text-background hover:opacity-90 transition-opacity"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 hero-grid overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
        <div className="absolute top-40 left-1/3 w-[400px] h-[400px] bg-accent-2/10 rounded-full blur-[100px] animate-pulse-glow pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs text-muted mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Now supporting 300+ premium APIs
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] animate-fade-in-delay-1">
            One balance, access to{" "}
            <span className="gradient-text">every API</span>{" "}
            on the internet
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed animate-fade-in-delay-2">
            Give your AI agents instant access to premium data and services.
            No subscriptions. No API keys. Just fractions of a cent per request.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-3">
            <a
              href="#get-started"
              className="w-full sm:w-auto px-8 py-3.5 text-base font-medium rounded-xl bg-gradient-to-r from-accent to-accent-2 text-background hover:opacity-90 transition-opacity"
            >
              Start for Free
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-3.5 text-base font-medium rounded-xl border border-border text-foreground hover:bg-card transition-colors"
            >
              See How It Works
            </a>
          </div>

          {/* Terminal preview */}
          <div className="mt-16 max-w-2xl mx-auto animate-fade-in-delay-3">
            <div className="rounded-xl border border-border bg-card/80 backdrop-blur overflow-hidden shadow-2xl shadow-accent/5">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-muted font-mono">terminal</span>
              </div>
              <div className="p-6 font-mono text-sm text-left space-y-2">
                <p>
                  <span className="text-muted">$</span>{" "}
                  <span className="text-accent">npx</span> agentpay onboard
                </p>
                <p className="text-muted">
                  Setting up AgentPay... done
                </p>
                <p className="text-muted">
                  Free credits added to your balance
                </p>
                <p className="text-green-400">
                  Ready! Your agents now have access to 300+ APIs
                </p>
                <p className="mt-4">
                  <span className="text-muted">$</span>{" "}
                  <span className="text-accent">agentpay</span> search &quot;find LinkedIn profile for John Doe&quot;
                </p>
                <p className="text-accent-2">
                  Found 3 results via PeopleEnrich API (cost: $0.002)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos / Integrations bar */}
      <section className="py-12 border-y border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-widest text-muted mb-8">
            Works with every AI agent platform
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 text-muted">
            {["Claude Code", "Cursor", "Codex", "Windsurf", "Claude Desktop", "GPT Agents", "LangChain", "AutoGPT"].map(
              (name) => (
                <span key={name} className="text-sm font-medium opacity-50 hover:opacity-100 transition-opacity">
                  {name}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Why agents choose <span className="gradient-text">AgentPay</span>
            </h2>
            <p className="mt-4 text-muted text-lg max-w-xl mx-auto">
              Stop juggling API keys and subscriptions. One balance powers everything.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "⚡",
                title: "300+ Premium APIs",
                description:
                  "Research, enrichment, social data, image generation, web scraping, email — all accessible from a single balance.",
              },
              {
                icon: "💸",
                title: "Pay Per Request",
                description:
                  "No subscriptions. Calls cost fractions of a cent to a few cents each. Fund once, access everything.",
              },
              {
                icon: "🔌",
                title: "Universal Compatibility",
                description:
                  "Works with Claude Code, Cursor, Codex, Windsurf, Claude Desktop, and 14+ more agent platforms.",
              },
              {
                icon: "🔑",
                title: "No API Keys Needed",
                description:
                  "Skip the sign-up gauntlet. AgentPay handles authentication so your agents can just work.",
              },
              {
                icon: "🛡️",
                title: "Secure Micropayments",
                description:
                  "Gas-free USDC micropayments rail supporting high-frequency, sub-cent programmable transfers.",
              },
              {
                icon: "🚀",
                title: "3 Integration Modes",
                description:
                  "Use as an agent skill, CLI tool, or MCP server — whatever fits your workflow best.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl border border-border bg-card/50 hover:bg-card hover:border-accent/30 transition-all duration-300"
              >
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Categories */}
      <section id="apis" className="py-24 md:py-32 border-t border-border/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Access <span className="gradient-text">every category</span> of data
            </h2>
            <p className="mt-4 text-muted text-lg max-w-xl mx-auto">
              Premium APIs across research, media, social, and more — all through a single interface.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                category: "People & Company Enrichment",
                apis: ["LinkedIn Profiles", "Company Data", "Org Charts", "Contact Info"],
                color: "from-cyan-400 to-blue-500",
              },
              {
                category: "Social Media Data",
                apis: ["Instagram", "TikTok", "YouTube", "Reddit", "Facebook"],
                color: "from-pink-400 to-rose-500",
              },
              {
                category: "Image & Video Generation",
                apis: ["Stable Diffusion", "DALL-E", "Video Gen", "Image Editing"],
                color: "from-violet-400 to-purple-500",
              },
              {
                category: "Web Search & Scraping",
                apis: ["Exa Search", "Google Maps", "Firecrawl", "Web Archive"],
                color: "from-amber-400 to-orange-500",
              },
              {
                category: "Email & Communication",
                apis: ["Transactional Email", "Outreach", "SMS", "Notifications"],
                color: "from-green-400 to-emerald-500",
              },
              {
                category: "File Storage & Hosting",
                apis: ["File Upload", "Persistent URLs", "CDN", "Media Hosting"],
                color: "from-sky-400 to-indigo-500",
              },
            ].map((cat) => (
              <div
                key={cat.category}
                className="p-6 rounded-2xl border border-border bg-card/50 hover:border-border transition-colors"
              >
                <div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${cat.color} text-background mb-4`}
                >
                  {cat.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.apis.map((api) => (
                    <span
                      key={api}
                      className="px-2.5 py-1 rounded-md bg-background border border-border text-xs text-muted"
                    >
                      {api}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 md:py-32 border-t border-border/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Up and running in <span className="gradient-text">60 seconds</span>
            </h2>
          </div>

          <div className="space-y-12">
            {[
              {
                step: "01",
                title: "Get your free credits",
                description: "Run the onboard command or visit the dashboard. You get free credits to start — no credit card needed.",
                code: "npx agentpay onboard",
              },
              {
                step: "02",
                title: "Connect to your agent",
                description: "Add AgentPay as an agent skill, CLI tool, or MCP server. One line is all it takes.",
                code: "agentpay connect --platform claude-code",
              },
              {
                step: "03",
                title: "Start making requests",
                description: "Your agent can now access 300+ premium APIs. Charges are automatic — fractions of a cent per call.",
                code: 'agentpay run "enrich linkedin.com/in/johndoe"',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 md:gap-10 items-start">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center font-bold text-background text-sm">
                  {item.step}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="rounded-lg border border-border bg-card/80 px-4 py-3 font-mono text-sm">
                    <span className="text-muted">$ </span>
                    <span className="text-accent">{item.code}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 md:py-32 border-t border-border/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Simple, <span className="gradient-text">transparent</span> pricing
          </h2>
          <p className="mt-4 text-muted text-lg max-w-xl mx-auto">
            No subscriptions. No commitments. Just fund your balance and pay per request.
          </p>

          <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$5",
                description: "Perfect for trying things out",
                features: ["~2,500 API calls", "All 300+ APIs", "CLI + Skill access", "Community support"],
              },
              {
                name: "Builder",
                price: "$25",
                description: "For serious agent workflows",
                features: ["~12,500 API calls", "All 300+ APIs", "CLI + Skill + MCP", "Priority support", "Usage analytics"],
                highlighted: true,
              },
              {
                name: "Scale",
                price: "$100",
                description: "For teams and production agents",
                features: ["~50,000 API calls", "All 300+ APIs", "All integration modes", "Dedicated support", "Custom rate limits"],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative p-6 rounded-2xl border text-left ${
                  plan.highlighted
                    ? "border-accent/50 bg-accent/5 gradient-border"
                    : "border-border bg-card/50"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-accent to-accent-2 text-background text-xs font-medium">
                    Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-muted text-sm"> one-time</span>
                </div>
                <p className="text-muted text-sm mt-1">{plan.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <svg className="w-4 h-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#get-started"
                  className={`mt-6 block text-center py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-accent to-accent-2 text-background hover:opacity-90"
                      : "border border-border hover:bg-card"
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="py-24 md:py-32 border-t border-border/50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Ready to give your agents{" "}
            <span className="gradient-text">superpowers</span>?
          </h2>
          <p className="mt-6 text-muted text-lg max-w-xl mx-auto">
            Get free credits and start accessing 300+ premium APIs in under a minute.
          </p>
          <div className="mt-10">
            <div className="inline-flex items-center gap-3 rounded-xl border border-border bg-card/80 px-5 py-3 font-mono text-sm">
              <span className="text-muted">$</span>
              <span className="text-accent">npx agentpay onboard</span>
              <button
                className="ml-2 p-1.5 rounded-md hover:bg-background transition-colors text-muted hover:text-foreground"
                aria-label="Copy command"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center font-bold text-background text-xs">
                A
              </div>
              <span className="text-sm font-semibold">AgentPay</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted">
              <a href="#" className="hover:text-foreground transition-colors">Docs</a>
              <a href="#" className="hover:text-foreground transition-colors">Blog</a>
              <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
              <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
            </div>
            <p className="text-xs text-muted">
              &copy; 2026 AgentPay. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
