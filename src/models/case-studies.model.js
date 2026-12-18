/**
 * Model: case-study catalogue.
 * Array order = card order in "Selected Work" (numbers 01, 02… are generated).
 * featured: true  → shown as a card in "Selected Work" on the home page.
 * visual          → card image: type 'photo' | 'browser' | 'phone'.
 * metric          → optional headline number shown on the card.
 */
(function (App) {
  App.models.caseStudies = [
    {
      id: 'riise-initiatives-2026',
      title: 'Riise Initiatives 2026',
      summary: 'Leading a team of 7 product designers through Riise’s 2026 festive and IPO launches — Diwali Week, Dhanteras, Muhurat Trading and the Jio &amp; NSE IPOs. 2.5× app users on Muhurat day and 4.7× ETF orders on Dhanteras.',
      tag: 'Leadership · Festive Launches',
      url: 'case-studies/riise-initiatives-2026.html',
      featured: true,
      visual: { type: 'photo', src: 'assets/images/case-studies/riise-initiatives-2026/loveleen-reviewing-designs-with-two-teammates-at-a.webp', alt: 'Design review with the team' },
    },
    {
      id: 'ie-client-portal',
      title: 'IE Client Portal',
      summary: 'A self-service research hub that replaced email distribution for Institutional Equities — 350+ companies across 27 sectors, designed solo across web, mobile and the internal CMS.',
      tag: 'B2B · Research',
      url: 'case-studies/ie-client-portal.html',
      featured: true,
      visual: { type: 'browser', url: 'portal.motilaloswal.com/dashboard', src: 'assets/images/case-studies/ie-client-portal/dashboard-latest-reports-view.jpg', alt: 'IE Client Portal dashboard' },
    },
    {
      id: 'pwm-app-revamp',
      title: 'Private Wealth Management App',
      summary: 'Complete redesign of the Private Wealth Management application serving 5000+ HNI daily active users across light and dark themes.',
      tag: 'Fintech · Mobile',
      url: 'case-studies/pwm-app-revamp.html',
      featured: true,
      visual: { type: 'phone', src: 'assets/images/case-studies/pwm-app-revamp/portfolio-overview.jpg', alt: 'PWM portfolio overview' },
    },
    {
      id: 'client-360-panel',
      title: 'Client 360 Dashboard',
      summary: 'Unified dashboard enabling RMs, Cluster Heads, and Regional Heads to access complete client business, family, and wealth profiles in a single interface.',
      tag: 'Dashboard · CRM',
      url: 'case-studies/client-360-panel.html',
      featured: true,
      visual: { type: 'browser', url: 'Client 360 — RM Overview', src: 'assets/images/case-studies/client-360-panel/client-360-dashboard-main-overview.jpg', alt: 'Client 360 dashboard' },
    },
    {
      id: 'unlisted-securities-trading-panel',
      title: 'Unlisted Securities Trading Panel',
      summary: 'A full lifecycle platform for managing unlisted equity transactions including inventory management, order workflows, multi-level approvals, and settlement flows.',
      tag: 'Trading · Platform',
      url: 'case-studies/unlisted-securities-trading-panel.html',
      featured: true,
      visual: { type: 'browser', url: 'Unlisted Securities — Dashboard', src: 'assets/images/case-studies/unlisted-securities-trading-panel/dashboard.jpg', alt: 'Unlisted Securities dashboard' },
    },
    {
      id: 'mo-research-assistant',
      title: 'MO Research Assistant',
      summary: 'AI-powered research feature on the Riise App providing live financial metrics, stock insights, and custom screeners for 250+ stocks. Currently serving 10,000+ customers daily.',
      tag: 'AI · Mobile',
      url: 'case-studies/mo-research-assistant.html',
      featured: true,
      visual: { type: 'phone', src: 'assets/images/case-studies/mo-research-assistant/chat-home.jpg', alt: 'MO Research Assistant chat home' },
    },
  ];
})(window.App);
