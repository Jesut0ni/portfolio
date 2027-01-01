// All the words on the site live here. Edit this file and every page updates.
//
// Inside text, ==words== are highlighted and [words](/link) become a link.

export type Item = { title: string; text: string };
export type ArtName = "banks" | "calendar" | "claims" | "phone" | "records" | "shield" | "blocks";

export type Company = {
  slug: string;
  name: string;
  badge?: string;
  role: string;
  summary: string;
  dates: string;
  art: ArtName;
  site: { href: string; label: string };
  lead: string;
  work?: Item[];
  /** Companies with a story get their own page at /work/<slug>. */
  story?: { title: string; role: string; result: string; sections: Item[] };
};

export type Project = {
  name: string;
  tagline: string;
  text: string;
  href: string;
  color?: string;
  image?: { src: string; width: number; height: number };
  art?: ArtName;
};

export const profile = {
  name: "Jesutoni Omiye",
  url: "https://jesutoniomiye.vercel.app",
  headline: "I build AI products that make complicated things ==simple==.",
  description:
    "Product Manager in Lagos building AI products that make complicated things simple, across healthcare, insurance and financial infrastructure.",
  email: "jesutoniomiye@gmail.com",
  cv: "/Jesutoni_Omiye_Product_Manager_CV.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/jesutoni-omiye/",
    github: "https://github.com/Jesut0ni",
    x: "https://twitter.com/Jesut0ni",
    instagram: "https://www.instagram.com/jesut0ni",
  },
};

// The hello at the top of the homepage cycles through these.
export const greetings = [
  "Hi",
  "Báwo ni",
  "Hola",
  "Kedu",
  "Bonjour",
  "Sannu",
  "Ciao",
  "How far",
  "Olá",
  "Jambo",
  "Hallo",
  "Namaste",
  "Sawubona",
  "Konnichiwa",
  "Merhaba",
  "Annyeong",
  "Salam",
  "Hej",
  "Kamusta",
  "Aloha",
  "Shalom",
];

export const intro: { text: string; note?: { value: string; label: string } }[] = [
  {
    text: "I’m a Product Manager based in Lagos, passionate about solving complex problems and building products that make people’s lives easier. From healthcare and insurance to financial infrastructure and AI, I enjoy understanding where existing systems fall short and turning those gaps into practical solutions.",
  },
  {
    text: "Right now I’m at [Mono](/work/mono), making it easier for businesses to connect to bank accounts, check who their customers are and go live.",
  },
  {
    text: "Before that I worked on [AI claims automation at Curacel](/work/curacel) (YC W22), so insurers could approve good claims faster and catch bad ones.",
    note: {
      value: "40 percent",
      label: "less time per claim",
    },
  },
  {
    text: "While studying Anatomy at university, I co-founded [JEAY Healthcare](/work/jeay), a digital healthcare platform connecting Nigerians to healthcare professionals, pharmacies, and diagnostic laboratories. We went from idea to a live product in six weeks.",
    note: {
      value: "3,000+",
      label: "users",
    },
  },
  {
    text: "At [Quant Systems](/work/quant) I took a CRM and help desk from first conversation to launch, and set the scope for a core banking app that is now live.",
    note: {
      value: "30 days",
      label: "discovery to launch",
    },
  },
  {
    text: "Away from work, I’m usually trying out a little idea. Some grow up to be real products, like [Plainly](https://plainlyai.vercel.app), which turns leases, payslips and HMO plans into plain English, and my [free tools for developers](#projects). When I’m not building or writing, I’m lost in a good movie.",
  },
];

export const companies: Company[] = [
  {
    slug: "mono",
    name: "Mono",
    role: "Product Manager",
    summary: "Open banking infrastructure for African businesses",
    dates: "Sep 2026 to now",
    art: "banks",
    site: {
      href: "https://mono.co",
      label: "mono.co",
    },
    lead: "I work on the parts of Mono that businesses and developers build with, from connecting a bank account to going live.",
    work: [
      {
        title: "Mono Connect",
        text: "I shape requirements for the widget that lets businesses link a customer’s bank account, with the customer’s consent.",
      },
      {
        title: "Identity checks",
        text: "I define how identity checks fit into the way lenders, fintechs and banks sign up their customers.",
      },
      {
        title: "Going live",
        text: "I work on the path from first test to launch: a sandbox by default, clear checks before go-live, and better docs and SDKs.",
      },
      {
        title: "Webhooks",
        text: "I defined how webhooks are delivered and retried, so partners can ==recover a missed one themselves==.",
      },
      {
        title: "Institution Management",
        text: "I wrote the requirements and shaped the designs. Teams now manage institutions ==without an engineer==.",
      },
      {
        title: "Payments testing",
        text: "I helped get the payout and collection sandboxes ready, so partners can test before they go live.",
      },
    ],
    story: {
      title: "Making Mono easier to build with",
      role: "Product Manager",
      result:
        "Institution Management is live, enabling teams to manage institution configurations independently without engineering support",
      sections: [
        {
          title: "A closer look",
          text: "Institution Management is the project I’d highlight first. Previously, managing or updating a financial institution required an engineer to make manual database changes.",
        },
        {
          title: "My part",
          text: "I wrote the requirements, shaped the designs and worked with engineering and design on priorities. I worked through who should be able to change what, and how each change is recorded.",
        },
        {
          title: "What changed",
          text: "The product is live, and authorised teams can now manage institution configurations independently without relying on engineering for manual updates.",
        },
      ],
    },
  },
  {
    slug: "quant",
    name: "Quant Systems",
    role: "Product Manager (Contract)",
    summary: "Core banking and customer management software",
    dates: "Jul to Sep 2026",
    art: "calendar",
    site: {
      href: "https://quantsystems.tech",
      label: "quantsystems.tech",
    },
    lead: "Two products in three months: a CRM and help desk I took to launch, and the first version of a core banking application.",
    work: [
      {
        title: "Quant Desk",
        text: "I led this CRM and help desk from discovery to ==launch in 30 days==, with 20 business users in the first week.",
      },
      {
        title: "Quant Core",
        text: "I wrote the requirements and set the full scope of version one: ledger, loans, deposits, investments and regulatory reporting. ==It has since gone live==.",
      },
      {
        title: "Regulation",
        text: "I mapped Central Bank of Nigeria rules to each part of the product, then used that to decide what to release first.",
      },
      {
        title: "Loan approvals",
        text: "I found where loan approvals got stuck across branches, which led to changes that ==reduced delays==.",
      },
      {
        title: "Pricing and packaging",
        text: "I worked with the commercial teams to price both products by the size of the institution and what it needed.",
      },
    ],
    story: {
      title: "Two products in three months at Quant",
      role: "Product Manager (Contract)",
      result: "==Launched in 30 days==, with 20 business users in the first week",
      sections: [
        {
          title: "A closer look",
          text: "Quant Core had to follow Central Bank of Nigeria rules from day one. I mapped the requirements, including customer checks, approvals and audit trails, to each part of the product.",
        },
        {
          title: "What came first",
          text: "The mapping showed what had to be in the first version, and I used it to decide what to release first.",
        },
      ],
    },
  },
  {
    slug: "curacel",
    name: "Curacel AI",
    badge: "YC W22",
    role: "Product Manager",
    summary: "AI-powered infrastructure for insurance",
    dates: "Sep 2025 to Aug 2026",
    art: "claims",
    site: {
      href: "https://www.curacel.co/",
      label: "curacel.co",
    },
    lead: "I worked on AI for insurers across Africa. I was one of two product managers, responsible for most product initiatives and day-to-day product execution.",
    work: [
      {
        title: "Claims automation",
        text: "The product read, reviewed and flagged claims for enterprise insurers, who could process each one in ==40% less time==.",
      },
      {
        title: "AI that reads claims",
        text: "We shipped document reading, AI claims review and agent workflows, with a person checking the cases that needed it.",
      },
      {
        title: "AI roadmap",
        text: "I set the roadmap and wrote the requirements behind it. Adoption ==rose 28%== among enterprise insurers.",
      },
      {
        title: "Curacel Pay",
        text: "I shaped the product strategy for the payments product insurers and brokers use to collect premiums.",
      },
      {
        title: "Faster payouts",
        text: "I scoped the automation that took claim payments ==from days to near instant==.",
      },
      {
        title: "Payment gateways",
        text: "I worked with engineering on card and bank transfer integrations, so money could move in more than one currency.",
      },
    ],
    story: {
      title: "AI for insurance claims at Curacel",
      role: "Product Manager. One of two PMs, responsible for most product initiatives and day-to-day product execution",
      result: "==40% less time== to process a claim, and adoption up 28% among enterprise partners",
      sections: [
        {
          title: "A closer look",
          text: "Insurers needed a faster way to process and approve valid claims while identifying suspicious claims for human review and potential fraud.",
        },
        {
          title: "How we shipped",
          text: "I set priorities, wrote the requirements and shipped in two-week sprints with engineers, data scientists and designers.",
        },
        {
          title: "Beyond the claim",
          text: "Approving a claim is only half the job. The insurer still has to pay it. I scoped the payout automation on Curacel Pay, and specified the reconciliation and risk workflows behind it.",
        },
      ],
    },
  },
  {
    slug: "jeay",
    name: "JEAY Healthcare",
    role: "Co-Founder and Product Lead",
    summary: "Affordable digital healthcare for Nigerians",
    dates: "May 2022 to Aug 2025",
    art: "phone",
    site: {
      href: "https://ng.linkedin.com/company/jeay-healthcare",
      label: "LinkedIn",
    },
    lead: "A digital healthcare startup I co-founded at university, making affordable healthcare more accessible through technology, connecting patients to healthcare professionals, pharmacies, and diagnostic laboratories.",
    work: [
      {
        title: "Idea to launch",
        text: "We had a live product ==in six weeks==, then grew past 3,000 users across three states.",
      },
      {
        title: "Talking to users",
        text: "I ran ==more than 50 interviews== and usability tests. They decided what we built and in what order.",
      },
      {
        title: "What we shipped",
        text: "Booking, health records and a marketplace of providers. Engagement ==rose 30%== and repeat use rose 22%.",
      },
      {
        title: "Spending less",
        text: "I cut operating costs by ==40% in three months== by stopping experiments that weren’t paying off.",
      },
      {
        title: "Leading the team",
        text: "I led delivery with engineers, clinicians and outside partners, from the first version through to growth.",
      },
    ],
    story: {
      title: "Building JEAY Healthcare from scratch",
      role: "Co-Founder and Product Lead",
      result: "==3,000+ users==, and operating costs cut 40% within three months",
      sections: [
        {
          title: "The problem",
          text: "Access to affordable, quality healthcare was limited, particularly for mental health, sexual and reproductive health, and diagnostic services. Patients needed a simpler way to access care without the usual barriers of cost and physical visits.",
        },
        {
          title: "What I learned",
          text: "How to build and grow a product with limited resources, take ownership of business outcomes, and balance product decisions with the realities of running a business.",
        },
      ],
    },
  },
  {
    slug: "healthdocx",
    name: "HealthDocX",
    role: "Product Operations",
    summary: "Turns paper health records into digital ones",
    dates: "",
    art: "records",
    site: {
      href: "https://www.linkedin.com/company/healthdocx-org/",
      label: "LinkedIn",
    },
    lead: "An AI platform that digitises medical records.",
  },
];

export const otherRoles = [
  {
    name: "Jeds Consulting",
    role: "Customer Support Specialist",
    dates: "Mar 2020 to Jul 2022",
    work: [
      {
        title: "Customer feedback",
        text: "I went through more than 500 pieces of feedback a month and turned them into changes, contributing to a ==15% rise in retention==.",
      },
      {
        title: "Solving problems",
        text: "I resolved 50 to 100 complex issues a month with technical teams, and cut the average time to fix one by ==30%==.",
      },
      {
        title: "Customer records",
        text: "I kept records across more than 1,000 customer interactions, so follow-ups didn’t get lost.",
      },
    ],
  },
  {
    name: "Freehit Fantasy Gaming Company",
    role: "Project Intern",
    dates: "May to Oct 2020",
    work: [
      {
        title: "Product and operations",
        text: "I delivered special projects with a team based in India, working remotely.",
      },
      {
        title: "Marketing",
        text: "I ran digital marketing across search, social, email and content.",
      },
    ],
  },
];

// The first project gets the large card.
export const projects: Project[] = [
  {
    name: "Plainly",
    tagline: "",
    text: "AI for Nigeria’s most confusing documents. Upload a lease, a payslip or an HMO plan and get plain English back, with red flags and clear next steps.",
    href: "https://plainlyai.vercel.app",
    color: "#1f6b4a",
    image: {
      src: "/projects/plainly.jpg",
      width: 1200,
      height: 750,
    },
  },
  {
    name: "Webhook Inspector",
    tagline: "See exactly what a webhook sends",
    text: "Get a URL, point Paystack, Flutterwave, Mono or any service at it, and read every webhook in plain words.",
    href: "https://webhookinspect.vercel.app/",
    color: "#8fb8de",
    image: {
      src: "/projects/webhook-inspector.jpg",
      width: 845,
      height: 528,
    },
  },
  {
    name: "API Response Explainer",
    tagline: "Find out why an API call failed",
    text: "Paste a response to see what happened and what to check next. It catches failures hidden behind a 200 OK.",
    href: "https://jesut0ni.github.io/api-response-explainer/",
    color: "#e9b44c",
    image: {
      src: "/projects/api-response-explainer.jpg",
      width: 1200,
      height: 750,
    },
  },
  {
    name: "JSON Diff",
    tagline: "See exactly what changed in an API response",
    text: "Every field that was added, removed or changed, including a number that quietly became a string.",
    href: "https://jesut0ni.github.io/json-diff/",
    color: "#f0a9b4",
    image: {
      src: "/projects/json-diff.jpg",
      width: 1200,
      height: 750,
    },
  },
  {
    name: "AgentGate",
    tagline: "OAuth for AI agents",
    text: "Control what an AI agent is allowed to do, log every call and revoke access instantly.",
    href: "https://github.com/Jesut0ni/agentgate",
    art: "shield",
  },
  {
    name: "Agent-tools",
    tagline: "An open registry of tools for AI agents",
    text: "Developers publish tools, and agents find and call them through one endpoint.",
    href: "https://github.com/Jesut0ni/agent-tools",
    art: "blocks",
  },
];

export const skills = [
  {
    title: "AI & Engineering",
    items: [
      {
        name: "LLM Application Development",
        text: "Shipping real product features on top of large language models",
      },
      {
        name: "AI Agents & Infrastructure",
        text: "Auth, registries, and the plumbing agents need to act safely",
      },
      {
        name: "Document AI & RAG",
        text: "Pulling meaning out of messy PDFs and explaining it plainly",
      },
      {
        name: "Prompt Engineering & Evals",
        text: "Designing prompts and testing them until the output holds up",
      },
      {
        name: "Building AI Agents",
        text: "Designing agents that plan, call tools, and finish real tasks",
      },
      {
        name: "Model Context Protocol (MCP)",
        text: "Standards-based tool integration so agents can call anything",
      },
      {
        name: "AI-Assisted Development",
        text: "Shipping faster with Claude Code and modern AI coding tools",
      },
      {
        name: "AI & Automation",
        text: "Putting models to work on the boring, high-volume problems",
      },
      {
        name: "OCR & NLP",
        text: "Turning scanned records and raw text into structured data",
      },
    ],
  },
  {
    title: "Product & Strategy",
    items: [
      {
        name: "Product Strategy",
        text: "Vision, positioning, and the bets worth making",
      },
      {
        name: "Roadmap Planning",
        text: "Sequencing work so the right things ship first",
      },
      {
        name: "User Research",
        text: "Talking to users before a single feature gets built",
      },
      {
        name: "User-Centered Design",
        text: "Designing around the person, not the feature",
      },
      {
        name: "Market Analysis",
        text: "Reading the landscape and finding the wedge",
      },
      {
        name: "Data Analysis",
        text: "Letting the numbers settle the argument",
      },
      {
        name: "Stakeholder Management",
        text: "Keeping teams, partners, and users aligned",
      },
      {
        name: "Agile & Scrum",
        text: "Shipping in tight, honest iterations",
      },
      {
        name: "Problem Solving",
        text: "Getting to the root, not just the symptom",
      },
    ],
  },
];

export const milestones: { title: string; detail: string; text?: string; items?: string[] }[] = [
  {
    title: "Hult Prize team lead",
    detail: "Ekiti State University, 2021 to 2024",
    text: "I led campus innovation programmes for ==over 1,000 students==.",
  },
  {
    title: "Certified in",
    detail: "A few of them, all on my about page",
    items: [
      "Claude Code in Action, Anthropic",
      "Product Prioritization, Product School",
      "Product Manager: An Introduction, IBM",
    ],
  },
  {
    title: "BSc Anatomy",
    detail: "Ekiti State University",
    text: "Where I ==co-founded JEAY== as a student.",
  },
];

// The first article is featured with its year.
export const writing: { title: string; source: string; href: string; year?: string }[] = [
  {
    title: "You cannot fix a webhook you cannot see. I built Webhook Inspector to show you.",
    source: "Medium",
    href: "https://medium.com/@jesutoniomiye/you-cannot-fix-a-webhook-you-cannot-see-i-built-webhook-inspector-to-show-you-cb11471a6286",
    year: "2026",
  },
  {
    title:
      "A 200 OK can still mean your request failed. I built an API Response Explainer to read the rest.",
    source: "Medium",
    href: "https://medium.com/@jesutoniomiye/a-200-ok-can-still-mean-your-request-failed-i-built-an-api-response-explainer-to-read-the-rest-999b4429a82c",
  },
  {
    title: "A text diff will not tell you what changed in your API. I built JSON Diff to fix it.",
    source: "Medium",
    href: "https://medium.com/@jesutoniomiye/a-text-diff-will-not-tell-you-what-changed-in-your-api-i-built-json-diff-to-fix-it-c328ab3a6d5e",
  },
  {
    title: "AI agents have a permissions problem. I built AgentGate to fix it.",
    source: "Medium",
    href: "https://medium.com/@jesutoniomiye/ai-agents-have-a-permissions-problem-i-built-agentgate-to-fix-it-45752f3734ed",
  },
  {
    title: "AI agents can call any tool. The hard part is finding and trusting them.",
    source: "Medium",
    href: "https://medium.com/@jesutoniomiye/ai-agents-can-call-any-tool-the-hard-part-is-finding-and-trusting-them-10f0949cacd1",
  },
  {
    title: "Nigerian JEAY is making healthcare accessible and affordable",
    source: "Techpoint Africa",
    href: "https://techpoint.africa/2023/02/20/jeay-affordable-accessible-healthcare-nigeria/",
  },
  {
    title: "How JEAY Healthcare is bridging the healthcare gap in EKSU",
    source: "Solutions Paper",
    href: "https://solutionspaper.com/how-jeay-healthcare-is-bridging-the-healthcare-gap-in-eksu/",
  },
  {
    title: "Two undergraduates build app for affordable, accessible healthcare",
    source: "Newspread",
    href: "https://newspread.ng/two-undergraduates-build-app-to-provide-affordable-accessible-healthcare/",
  },
  {
    title: "The challenges faced by medical students in Nigeria",
    source: "MedZone TV",
    href: "https://medzonetv.com/articles/the-challenges-faced-by-medical-students-in-nigeria/",
  },
];

export const about = {
  title: "Great products solve real problems. I make sure they do.",
  paragraphs: [
    "I’m a Product Manager with experience taking products from early ideas to launch and growth. I’ve worked across healthcare, insurance, and fintech, figuring out what users need, working with teams to solve problems, and making sure things actually get shipped. I enjoy the mix of understanding a problem, figuring out what to build, and working through all the details it takes to get it done.",
    "A lot of my recent work has been around AI. I’ve been building [Plainly](https://plainlyai.vercel.app), a tool that helps people understand confusing Nigerian documents in plain English, as well as [AgentGate](https://github.com/Jesut0ni/agentgate) and [agent-tools](https://github.com/Jesut0ni/agent-tools), open-source projects exploring how AI agents can interact with systems safely. I enjoy getting hands-on with LLMs, RAG, and AI agents, not just thinking about them from a product perspective, but experimenting and building with them.",
    "Before this, I co-founded [JEAY Healthcare](/work/jeay) while studying Anatomy at university. We took the idea to a live product in six weeks and went on to serve over 3,000 users. Since then, I’ve worked on products across healthtech, insurance, and financial infrastructure, including my current work at [Mono](/work/mono).",
    "I’m interested in problems worth solving, teams that care about what they’re building, and products that make a real difference. I’m always happy to talk about interesting product work.",
    "Outside work, I enjoy watching movies, trying out little ideas, building random tools, and writing about things I find interesting. I like having something to keep me curious, but I also enjoy switching off and getting lost in a good movie.",
  ],
  leadership: {
    name: "Hult Prize, Ekiti State University",
    role: "Team Lead, Oct 2021 to Apr 2024",
    text: "Campus innovation programmes for over 1,000 students, with teams of 10 to 20 volunteers.",
  },
  education: {
    name: "BSc Anatomy",
    school: "Ekiti State University",
  },
  certifications: [
    "Introduction to Agent Skills, Anthropic",
    "Claude Code in Action, Anthropic",
    "Product Prioritization Micro-Certification, Product School",
    "AI & Automation, TS Academy",
    "Product Manager: An Introduction, IBM",
    "Project Management Essentials Certified, Management and Strategy Institute",
    "Data Science: Probability, Harvard University (edX)",
  ],
};
