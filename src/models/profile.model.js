/** Model: personal profile, resume and about-page content. Edit here, not in HTML. */
(function (App) {
  App.models.profile = {
    name: 'Loveleen Anand',
    initials: { first: 'L', last: 'A' },
    title: 'Senior Product Designer',
    location: 'Mumbai, India',
    city: 'Mumbai',
    experienceYears: '5+ Years',
    email: 'imla1112work@gmail.com',
    phone: '+91 8860817937',
    links: {
      linkedin: 'https://in.linkedin.com/in/loveleen-anand-189a59187',
      behance: 'https://www.behance.net/youidesign_leen',
    },
    // Portrait from the previous portfolio. If it can't load, the fallback is shown instead.
    photo: 'https://www.figma.com/api/mcp/asset/25be22c7-83a3-45a2-b438-dc14df8f4c63',
    photoFallback: 'assets/images/case-studies/riise-initiatives-2026/loveleen-sketching-riise-home-screen-ideas-on-pape.webp',
    resumePdf: 'assets/docs/loveleen-anand-resume-2026.pdf',
    copyrightYear: 2026,

    hero: {
      // Animated word by word. Wrap the highlighted part in <accent>…</accent>.
      headline: "Hi, I'm <accent>Loveleen Anand.</accent> I'm a Senior Product Designer who blends strategy, storytelling, and design to transform complex products into seamless user experiences.",
      sub: 'Senior Product Designer with 5+ years of experience, specializing in fintech for the past 3+ years. I craft high-impact digital products that balance user needs, business goals, and growth.',
      meta: [
        { label: 'Experience', value: '5+ Years' },
        { label: 'Based in', value: 'Mumbai, India' },
        { label: 'Focus', value: 'B2C · B2B · SaaS · AI Products' },
        { label: 'Now', value: 'Leading a team of 7' },
      ],
    },

    // Words for the gold marquee band.
    marquee: ['Product Design', 'Design Systems', 'AI Product Design', 'Dashboard Design', 'User Research', 'Prototyping'],


    workPeriod: '2022 — Present',

    about: {
      photos: [
        'https://www.figma.com/api/mcp/asset/1c7b9805-d7e0-4e14-873c-7f0185234a5b',
        'https://www.figma.com/api/mcp/asset/de6f131f-37b2-4b7a-94c9-2e5a33bba6f9',
        'https://www.figma.com/api/mcp/asset/fced69b1-588a-4a66-bc5e-9ec7d7bcc0cf',
        'https://www.figma.com/api/mcp/asset/8c01db3b-e298-4fe8-b07f-f590fd1c9197',
        'https://www.figma.com/api/mcp/asset/8958556a-4efc-42e0-96cc-b23cb18204ac',
        'https://www.figma.com/api/mcp/asset/59a7ea4f-93bb-4921-bc60-4770688f708c',
      ],
      paragraphs: [
        "This space is a little collection of the things I love — from nature's beauty 🌿 to city chaos 🚇, from quiet moments 🎧 to food comas 🍜. Welcome to my world! Every month or two, I hit pause on the 9-to-5 ⏸️ and hit the road instead — chasing new cities 🗺️, cultures 🌍, and conversations ☕. I'm the kind of person who'll hike a mountain 🏞️ just to find the perfect sunset shot 🌅… and then hunt down the best street food right after (spoiler: I'm a Delhiite, so being a foodie is basically in my DNA 😉).",
        "When I'm not planning my next escape ✈️, you'll find me with a paintbrush in one hand 🎨 and a documentary queued up in the background 🎬. Oh, and noodles? Forever my comfort food, travel buddy, and love language 🍜💛.",
      ],
    },

    education: [
      { school: 'IIT, Delhi', course: 'Advance Design Thinking in User Experience, Diploma', years: '2022-2023' },
      { school: 'DesignBoat UI/UX School, Bangalore', course: 'Certification in UI/UX Design', years: '2021' },
      { school: 'NIFT, Delhi', course: 'Business &amp; Fashion Integration, Diploma', years: '2019-2020' },
      { school: 'Noida International University, Noida', course: 'Bachelor of Design', years: '2016-2020' },
    ],

    skills: [
      'UI/UX Design', 'Product Design', 'Design Systems', 'Prototyping', 'Wireframes', 'User Research',
      'Information Architecture', 'AI Product Design', 'CRM Design', 'Dashboard Design', 'Usability Testing',
      'Design Strategy', 'Stakeholder Collaboration',
    ],

    // Points may contain <b> for emphasis.
    experience: [
      {
        company: 'Motilal Oswal Financial Services, Mumbai',
        role: 'Sr. Product Designer, Manager',
        dates: 'Sept 2022- Present',
        points: [
          'Delivered a complete revamp of the <b>PWM (Private Wealth Management) App</b>, in both light and dark theme. <b>5000+</b> daily active users (Only HNIs)',
          'Led end-to-end design for a <b>CRM Portal</b> in the Private Wealth Management domain, catering to Relationship Managers (RMs) and Customer Support Executives (CSEs).',
          'Spearheaded AI integration within the CRM by designing <b>Pulse AI Chatbot</b>, improving operational efficiency for 300+ RMs &amp; CSEs.',
          'Designed <b>Client 360 Dashboard</b>, reducing information access time from <b>5 minutes to under 30 seconds</b> (90% improvement).',
          'Designed <b>Unlisted Securities Trading Platform</b>, a full-stack product enabling inventory management, order workflows, multi-level approvals, settlement flows, and automated GL revenue booking.',
          'Designed and launched <b>MO Research Assistant (AI Chatbot)</b> within the <b>RIISE App</b>, driving <b>10,000+ daily active users</b>.',
          'Conceptualised and delivered <b>Stock SIP feature</b>, achieving <b>7,000+ active SIPs</b> within 3 months through <b>100% organic adoption.</b>',
          'Designed the <b>IDFC Alliance Tool</b>; generated ₹60 Lakhs in revenue post-launch.',
        ],
      },
      {
        company: 'Grynow Media Ltd., Gurugram',
        role: 'UI/UX Design, Assistant Manager',
        dates: '2021- 2022',
        points: ['Designed <b>FAYM Application</b> and Website. <b>7 Million+</b> Monthly Visitors.'],
      },
      {
        company: 'Wareferro World Advent Ltd., Remote',
        role: 'UI/UX Designer',
        dates: '2021',
        points: ['Designed Web + MWeb platform called <b>Medzgo</b> for online doctor consultations, medicine booking, Covid-19 Tests booking.'],
      },
    ],
  };
})(window.App);
