export type BlogImage = { src: string; alt: string; width: number; height: number; caption?: string };

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | ({ type: 'img' } & BlogImage)
  | { type: 'gallery'; images: BlogImage[] }
  | { type: 'callout'; text: string }
  | { type: 'pull'; text: string }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }
  | { type: 'cta'; label: string; href: string };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  date: string;
  updated: string;
  author: string;
  authorTitle?: string;
  tag?: string;
  cover: { src: string; alt: string; width: number; height: number };
  keywords: string[];
  readMinutes: number;
  body: BlogBlock[];
};

const portrait = (file: string, alt: string): BlogImage => ({ src: `/images/blog/${file}`, alt, width: 960, height: 1280 });

export const posts: BlogPost[] = [
  {
    slug: 'ai-agents-vs-ai-infrastructure',
    title: 'AI agents or AI infrastructure: which one your business needs right now',
    seoTitle: 'AI Agents vs AI Infrastructure: Which Is Better for Your Business?',
    description:
      'AI agents or AI infrastructure? Use the 25 employee rule to decide. Small businesses and home service companies under 25 employees get the highest AI ROI from agents first. Over 25, build the AI infrastructure: connected systems and one company app.',
    excerpt:
      'Every business implementing AI is doing one of two things: adding AI agents here and there, or building a full AI infrastructure. Here is which one gives you the highest ROI right now, and the simple rule I use to decide.',
    date: '2026-12-31',
    updated: '2026-12-31',
    author: 'Antonio Wilson',
    authorTitle: 'Founder, OTAI Systems',
    tag: 'AI for business',
    cover: { src: '/images/blog/ai-agents-vs-ai-infrastructure/cover-antonio.webp', alt: 'Antonio Wilson, founder of OTAI Systems, planning AI agents and AI infrastructure for a client', width: 960, height: 1280 },
    keywords: [
      'AI agents vs AI infrastructure',
      'AI agents for small business',
      'AI infrastructure for business',
      'AI implementation strategy',
      'AI ROI for small business',
      'when to build AI infrastructure',
      'custom company app',
      'AI dashboard for business',
      'AI automation for home service businesses',
      'scalable AI systems',
      'AI automation agency Michigan',
      'home service business',
    ],
    readMinutes: 6,
    body: [
      { type: 'p', text: 'Every business implementing AI right now is doing one of two things. They are either putting AI agents in place here and there, or they are building an AI infrastructure.' },
      { type: 'p', text: 'So which one is better? The honest answer: in the long haul, the infrastructure wins. But if your company is under 25 employees, infrastructure is not the highest ROI move for you right now. AI agents are.' },
      { type: 'p', text: 'Here is how to tell the difference, and the simple rule I use to decide which one a business should build first.' },

      { type: 'h2', text: 'What an AI agent is' },
      { type: 'p', text: 'An AI agent is one system built to own one job from start to finish. It answers calls, follows up with leads, qualifies applicants or sends outreach, every time, without someone babysitting it.' },
      { type: 'p', text: 'Agents get set in place one at a time, wherever the business is losing the most time or money. That is why they pay off fast. You fix the biggest leak first and feel it that month.' },
      { type: 'img', src: '/images/blog/ai-agents-vs-ai-infrastructure/hiring-agent-workflow.webp', alt: 'AI agent for small business that screens job applicants, scores answers with Claude and books interviews automatically', caption: 'A hiring agent: it filters applicants, scores their answers with AI, sends the owner a review email and books the interview.', width: 1280, height: 458 },

      { type: 'h2', text: 'What AI infrastructure is' },
      { type: 'p', text: 'AI infrastructure is the whole operation connected. A stack of systems and software, tied together into your own company app, where everyone logs in and handles their side of the business: sales, operations, the office, the field.' },
      { type: 'p', text: 'Instead of separate agents doing separate jobs, every system shares the same data, the same dashboard and the same source of truth. Leads, jobs, payments, hiring and reporting all live in one place.' },
      { type: 'img', src: '/images/blog/ai-agents-vs-ai-infrastructure/ai-infrastructure-stack.webp', alt: 'AI infrastructure for business built on Supabase, Claude, n8n, Instantly and Stripe', caption: 'The kind of stack behind a company app: database, AI, workflows, outreach and payments, all connected.', width: 1280, height: 427 },

      { type: 'h2', text: 'The 25 employee rule' },
      { type: 'p', text: 'Deciding between AI agents and AI infrastructure usually comes down to one question: how many employees do you have? It works a lot like deciding when to hire.' },
      { type: 'table', caption: 'AI agents vs AI infrastructure by company size', head: ['Company size', 'Build first', 'Why'], rows: [
        ['Under 25 employees', 'AI agents', 'Fastest ROI. Each agent fills a seat or plugs a leak, and you see the results right away.'],
        ['25 employees or more', 'AI infrastructure', 'Enough people and moving parts that one connected company app saves more than any single agent can.'],
      ] },
      { type: 'p', text: 'At around 25 employees, infrastructure beats agents. Below that, you do not have enough people logging in to justify a full company app yet, and every dollar works harder inside a focused agent.' },

      { type: 'h2', text: 'Under 25 employees: get AI agents in place' },
      { type: 'p', text: 'For most small businesses and home service companies, AI agents are where the money is. Start with the seat costing you the most: missed calls, slow follow up, outreach nobody has time for, applicants nobody has time to screen.' },
      { type: 'img', src: '/images/blog/ai-agents-vs-ai-infrastructure/outreach-agent-v1.webp', alt: 'n8n AI outreach agent that pulls leads, finds company domains, verifies emails and writes icebreakers', caption: 'Outreach agent, version one: pull leads, find the domain, verify the email, write the icebreaker.', width: 1280, height: 692 },
      { type: 'img', src: '/images/blog/ai-agents-vs-ai-infrastructure/outreach-agent-v2.webp', alt: 'Upgraded n8n outreach agent that checks each lead and sends it down the right path before adding it to Instantly', caption: 'Version two: every lead gets checked and sent down the right path before it hits the campaign.', width: 1280, height: 383 },
      { type: 'p', text: 'Both of those are outreach agents. Each one does a single job: pull leads, verify them, personalize the email and load the campaign. No company app required.' },

      { type: 'h2', text: 'Over 25 employees: build the AI infrastructure' },
      { type: 'p', text: 'Once you have a team, the problem changes. It is no longer one leak. It is ten departments, a dozen tools and information living in five places. That is when infrastructure pays for itself: one system, one dashboard, every person working from the same data.' },
      { type: 'img', src: '/images/blog/ai-agents-vs-ai-infrastructure/document-processing-system.webp', alt: 'Connected AI system that processes documents with AI, files them in Google Drive and syncs every record across the business', caption: 'Bigger systems start to look like this: many processes connected, sharing data instead of working alone.', width: 1280, height: 733 },
      { type: 'p', text: 'Yes, the infrastructure costs more up front. But in the end it lands about the same as setting a bunch of agents in place one by one, and both get the job done. The difference is timing: what your business can use today.' },

      { type: 'h2', text: 'Build agents that connect later' },
      { type: 'p', text: 'Here is what most people miss. Whoever builds your AI agents should be building them to connect, even if you never asked for it.' },
      { type: 'p', text: 'That is how we build at OTAI. The agents are set up to operate now, but every one is built so it can easily tie into other agents, plug into a dashboard and become part of the infrastructure when you are ready for it. You are not paying to rebuild later. You are stacking.' },
      { type: 'pull', text: 'Your AI partner should be building for where your company is going, not just where it is today.' },
      { type: 'img', src: '/images/blog/ai-agents-vs-ai-infrastructure/connected-ai-infrastructure.webp', alt: 'Scalable AI systems where single AI agents connect into one AI infrastructure', width: 1280, height: 606 },

      { type: 'h2', text: 'So, where are you at?' },
      { type: 'p', text: 'Decide which side you are on:' },
      { type: 'ul', items: [
        'Under 25 employees: get AI agents in place. Fix the biggest leak first and stack from there.',
        '25 employees or more: get the AI infrastructure in place. Connect everything into one company app.',
      ] },
      { type: 'p', text: "Either way, both work. It just comes down to where you are in your business right now. If you're running a home service business in Michigan and want to know which one fits, book a call with me. I'll tell you exactly where to start." },
      { type: 'cta', label: 'Book a call with Antonio', href: '/#book' },
    ],
  },
  {
    slug: 'first-ai-implementation',
    title: 'The first AI implementation',
    seoTitle: 'The First AI Implementation for Your Business: AI-Built Website, SEO, Lead Forms and a CRM',
    description:
      "The first AI implementation for a small business isn't a chatbot. It's an AI-built website with Claude, GitHub, Vercel and Supabase, AI SEO with SEO, AEO and GEO, a lead capture form, automated lead follow-up and an Airtable CRM for home service businesses in Michigan.",
    excerpt:
      'Everyone thinks AI means chatbots and voice agents. The first AI implementation I recommend is the one most owners never consider: a website built by AI, ranked with AI, and wired to capture, answer and log every lead.',
    date: '2026-12-28',
    updated: '2026-12-28',
    author: 'Antonio Wilson',
    authorTitle: 'Founder, OTAI Systems',
    tag: 'AI for business',
    cover: { src: '/images/blog/first-ai-implementation/quote-request-cover.webp', alt: 'A $10-25k built-ins quote request captured by an AI-built website for Next Level Carpentry', width: 960, height: 1280 },
    keywords: [
      'AI implementation',
      'AI for small business',
      'AI-built website',
      'AI SEO',
      'SEO, AEO and GEO',
      'long-tail keywords',
      'lead capture form',
      'automated lead follow-up',
      'CRM for small business',
      'Airtable CRM',
      'home service business',
      'Michigan',
    ],
    readMinutes: 8,
    body: [
      { type: 'p', text: 'When most owners hear "AI for small business," they picture chatbots, voice agents and robots answering the phone.' },
      { type: 'p', text: 'The first AI implementation I recommend is something most people don\'t even consider: your website. Not just having one. Having it built by AI, ranked with AI, and set up to capture, answer and log every lead that comes through it.' },
      { type: 'p', text: "Here's how I set it up, step by step, and why it comes before everything else." },
      { type: 'img', src: '/images/blog/first-ai-implementation/antonio-planning-patio.webp', alt: 'Antonio Wilson planning an AI implementation for a small business website', width: 960, height: 1280 },

      { type: 'h2', text: 'Have AI build your website' },
      { type: 'p', text: 'Start with the site itself. I connect Claude, Supabase and Vercel so every change runs through one place.' },
      { type: 'p', text: "You hand Claude your changes, your images, your new services, everything. Claude converts the images for high quality and high performance on the website, writes the change into the site's files, puts those files into GitHub and launches it on Vercel. Now you have your site set up." },
      { type: 'p', text: "That changes how you think about a website. An update isn't a project you schedule with a developer anymore. It's a message. New photos from a job, a new service, a new town you're serving: it goes in the same day." },
      { type: 'img', src: '/images/blog/first-ai-implementation/nlc-website.webp', alt: 'Next Level Carpentry AI-built website with a three-step lead capture form', caption: "Next Level Carpentry's site, with the quote form right on the homepage", width: 1280, height: 683 },

      { type: 'h2', text: 'How the stack fits together' },
      { type: 'p', text: 'Four tools, each with one job:' },
      { type: 'table', caption: 'The AI website stack: Claude, GitHub, Vercel and Supabase', head: ['Tool', 'What it does'], rows: [
        ['Claude', 'Builds the pages, writes the code, optimizes every image and applies the SEO.'],
        ['GitHub', "Stores every version of your site's files, so nothing is ever lost and any change can be rolled back."],
        ['Vercel', 'Launches the site and pushes every update live.'],
        ['Supabase', 'The database behind the site, for forms, leads and anything you want to keep.'],
      ] },
      { type: 'p', text: "Once they're connected, the whole loop runs from a conversation with Claude: change, file, GitHub, live." },
      { type: 'img', src: '/images/blog/first-ai-implementation/github.webp', alt: "GitHub, where an AI-built website's files are stored before Vercel launches them", width: 1000, height: 560 },

      { type: 'h2', text: 'Let AI handle your SEO, AEO and GEO' },
      { type: 'p', text: "A website nobody finds doesn't do anything. So the next step is using AI to pull the most powerful keywords and long-tail keywords for your business, and to put proper SEO, AEO and GEO into every page." },
      { type: 'ul', items: [
        'SEO (search engine optimization): ranking in Google when people search for your service and your town.',
        'AEO (answer engine optimization): structuring your pages so search engines can pull your answers straight into results.',
        "GEO (generative engine optimization): making your site clear enough that AI tools like ChatGPT, Claude and Google's AI answers understand it and mention you.",
      ] },
      { type: 'p', text: 'Claude pulls the keywords and applies them where they count: page titles, headings, descriptions, image text and the structured data search engines read. Long-tail keywords matter most for a local business. "Built-ins in Rockford, Michigan" has fewer searches than "carpenter," but the person searching it is ready to hire.' },
      { type: 'p', text: "Once that's in place, you're gaining traffic to your business organically. No ad spend keeping it alive." },
      { type: 'img', src: '/images/blog/first-ai-implementation/joshua-kitchen-walkthrough.webp', alt: 'Joshua Fairchild of Next Level Carpentry showing finished kitchen cabinets', caption: 'Joshua Fairchild of Next Level Carpentry. His site targets the services and towns his customers actually search for.', width: 960, height: 1280 },

      { type: 'h2', text: 'Keep it fed: one or two blog posts a week' },
      { type: 'p', text: "Yes, there's some work you have to do consistently over the months. It's not as heavy as social media, but it's still periodic: once or twice a week, you post and update blogs on your site." },
      { type: 'p', text: 'Every post adds more keywords to your site and gives Google another reason to rank you higher. With AI, a post is a voice note and some photos, not a day at the computer. The post you\'re reading right now was built exactly that way.' },
      { type: 'pull', text: 'A website without new content is a business card. A website you keep feeding is a lead machine.' },

      { type: 'h2', text: 'Put a form in place to capture every visitor' },
      { type: 'p', text: 'Now the traffic is coming. You need a form in place to collect people\'s information, or that traffic just leaves.' },
      { type: 'p', text: "Keep it simple up front: name, email and phone first, then the details. Next Level Carpentry's form does it in three short steps, so a homeowner is never staring at a wall of questions." },

      { type: 'h2', text: 'Automate the response instantly' },
      { type: 'p', text: 'Once the form is set in place, it needs to be automated so every person gets an instant response: "Hey, we got your information. We will be in touch with you within the next 24 to 48 hours."' },
      { type: 'p', text: "That one email tells the lead they weren't ignored, sets the expectation and buys you time. At the same moment, the owner gets an alert with everything the lead submitted, so nobody has to dig for it." },
      { type: 'img', src: '/images/blog/first-ai-implementation/quote-request-alert.webp', alt: 'Automated lead follow-up alert for a $2-5k finish carpentry quote request', caption: "The owner's alert for a $2-5k finish carpentry request. Personal info is blacked out.", width: 1280, height: 1139 },

      { type: 'h2', text: 'Log every lead in a CRM first' },
      { type: 'p', text: "We want to prepare for the future, so the CRM gets set up too. Software like Airtable, where the form's information goes into the CRM right before we even email these people." },
      { type: 'p', text: "That way, you have everything logged. If 10 people come through and five close, you still have five other people you could close down the line. Without a CRM, those five are gone the day you stop thinking about them." },
      { type: 'img', src: '/images/blog/first-ai-implementation/form-to-crm-workflow.webp', alt: 'Lead capture automation logging form submissions in an Airtable CRM before sending emails', caption: 'Every submission is logged in Airtable first, then the emails go out. Quotes and job applications each get their own route.', width: 1280, height: 736 },

      { type: 'h2', text: 'Why this is the first thing I ask about' },
      { type: 'p', text: 'When I talk to an owner about AI, the first thing I ask is:' },
      { type: 'ul', items: ['Do we have a proper site set up?', 'Is the form set up in place?', 'Do we have a CRM?', 'Is SEO pushing?'] },
      { type: 'p', text: "If not, we're missing the foundation of the business and of the marketing. That's part of what our AI systems do. Yes, we work on saving you time and building backend systems, but it's also about one question: how can we improve your cash flow?" },
      { type: 'p', text: 'This gets set in place first because it benefits you over time and the benefits grow. The first month, you may only get two people. The next month, four. Then six. Then eight. Every month it builds on the last.' },

      { type: 'h2', text: "You're building a list for everything that comes next" },
      { type: 'p', text: "While that happens, you're collecting data from every person who goes on your site and submits their information. You're building a list of leads." },
      { type: 'p', text: 'So in the future, if you want to set up a newsletter, or something more advanced like AI going out and working leads through the sales process, everything is already set in place. The leads are logged, the history is there and the system is ready to plug into.' },
      { type: 'p', text: "That's why it's the number one thing you need to implement with AI. If you're a home service business in Michigan and you want this set up, book a call with me. I'll show you what's missing and what to build first." },
      { type: 'cta', label: 'Book a call with Antonio', href: '/#book' },
    ],
  },
  {
    slug: 'ai-agents-vs-automation-vs-llms',
    title: 'AI Agents vs. Automation vs. LLMs: What Your Business Actually Needs',
    seoTitle: 'AI Agents vs Automation vs LLMs',
    description:
      'AI agents, automation, and LLMs do different jobs. Learn what each one is and how home service contractors in Michigan build AI systems that never fail.',
    excerpt:
      'Everyone is selling "AI" right now, but agents, automations, and LLMs do completely different jobs. Here is what each one is, when a home service contractor should use it, and how to stack them so your business runs without errors.',
    date: '2026-12-24',
    updated: '2026-12-24',
    author: 'Antonio Wilson',
    cover: {
      src: '/images/blog/ai-agents-vs-automation-vs-llms-cover.jpg',
      alt: 'Antonio Wilson and Chad of OTAI Systems building AI automation systems for home service contractors',
      width: 1920,
      height: 1440,
    },
    keywords: [
      'AI agents',
      'AI automation',
      'LLM',
      'AI automation for contractors',
      'workflow automation for home service companies',
      'AI receptionist for contractors',
      'missed call text back for contractors',
      'AI voice agent for HVAC companies',
      'AI automation agency in Michigan',
      'home service contractors',
    ],
    readMinutes: 8,
    body: [
      {
        type: 'p',
        text: 'Everyone is selling "AI" right now. Most home service contractors hear agents, automation, and LLMs thrown around like they mean the same thing. They do not. Each one does a different job, and knowing the difference is what separates a system that saves you real hours every week from another subscription you forget you are paying for.',
      },
      {
        type: 'p',
        text: 'This is the breakdown we walk through with roofing, HVAC, plumbing, painting, landscaping, and remodeling companies across Michigan before we build anything.',
      },
      { type: 'h2', text: 'The short answer' },
      {
        type: 'ul',
        items: [
          'An LLM is the brain. It reads, writes, and reasons. You talk to it and it responds.',
          'An AI agent is an LLM with a job. It is connected to your tools, given a goal and a set of rules, and decides how to get the task done. The best ones handle 1 to 3 tasks.',
          'An automation is the full system. It runs a process across your software, step by step, the same way every time. Add AI agents inside it and the system becomes agentic.',
        ],
      },
      {
        type: 'p',
        text: 'Every contracting business needs all three eventually. Which one you need first depends on what is costing you the most money right now.',
      },
      { type: 'h2', text: 'What is an LLM?' },
      {
        type: 'p',
        text: 'LLM stands for large language model. ChatGPT, Claude, and Gemini are LLMs. You communicate with it back and forth, and it responds. Some are connected to a tool or two, so they can take a simple action for you, like drafting an email or pulling up a file.',
      },
      {
        type: 'p',
        text: 'An LLM is the best tool you have for thinking: planning, writing, working through a problem, figuring out what to automate. On its own it does not run anything. It waits for you to ask, and it can get things wrong. That is why it should guide your business, not operate it.',
      },
      {
        type: 'callout',
        text: 'Contractor example: you ask an LLM to look at how leads come into your roofing company and map out which steps could be automated. It gives you the plan. It does not run the plan.',
      },
      {
        type: 'gallery',
        images: [
          portrait('antonio-wilson-otai-lounge.jpg', 'Antonio Wilson, founder of OTAI Systems, a Michigan AI automation agency'),
          portrait('antonio-wilson-strategy-session.jpg', 'Antonio Wilson planning AI systems for home service contractors'),
        ],
      },
      { type: 'h2', text: 'What is an AI agent?' },
      {
        type: 'p',
        text: 'An AI agent is an LLM put to work. It is connected to your tools (your phone line, your CRM, your calendar, your inbox), given a goal, and given rules to follow. Unlike a fixed script, an agent decides how to complete the task based on what is in front of it. An agent runs one of three ways:',
      },
      {
        type: 'ul',
        items: [
          'A trigger: a missed call, a new form submission, a job marked complete.',
          'A schedule: every morning at 7am, every Monday, the first of the month.',
          'A manual trigger: you hit a button and it runs.',
        ],
      },
      {
        type: 'p',
        text: 'Agents can live anywhere in your business, from the front end where homeowners reach you to the back end where your team does the work. The most reliable agents are narrow. They handle 1 to 3 tasks and nothing else.',
      },
      { type: 'h3', text: 'Examples of AI agents for home service contractors' },
      {
        type: 'ul',
        items: [
          'An AI receptionist for roofing companies that answers every call, qualifies the job, and books the inspection.',
          'Missed call text back for contractors: the caller gets a text within seconds, and the agent collects their project details before they call your competitor.',
          'An AI voice agent for HVAC companies that handles after hours calls and books emergency service.',
          'A review agent that sends a Google review request the moment a job is marked complete.',
          'A reporting agent that pulls your weekly numbers and drops them in your inbox every Monday.',
        ],
      },
      {
        type: 'p',
        text: 'Our rule: make most of your agents one-off agents. One job, done right, every time. A one-off agent is faster to build, easier to fix, and almost impossible to break. Five simple agents that never fail beat one complicated agent that breaks every other week.',
      },
      {
        type: 'img',
        src: '/images/blog/antonio-building-systems.jpg',
        alt: 'Antonio Wilson building an AI agent for a home service contractor',
        width: 960,
        height: 1280,
      },
      { type: 'h2', text: 'What is an automation?' },
      {
        type: 'p',
        text: 'An automation is the full system. It takes a process your team is doing by hand across multiple pieces of software and connects it end to end. Each step is defined in advance, so it runs the same way every time. That predictability is what makes automation the backbone of a contracting business.',
      },
      {
        type: 'p',
        text: 'This is where it gets powerful. When you place AI agents inside the automation at the steps that need judgment (qualifying a lead, answering a question, deciding who to follow up with), the system becomes agentic. It does not just move data from one app to another. It handles the work, inside the rules you set.',
      },
      {
        type: 'callout',
        text: 'Contractor example: a lead comes in, gets qualified, lands in your CRM, gets an estimate scheduled, receives follow ups until they book, gets invoiced when the job is done, and gets a review request after. One system. No one on your team touches it until it is time to show up and do the job.',
      },
      {
        type: 'gallery',
        images: [
          portrait('antonio-wilson-on-the-road.jpg', 'Antonio Wilson of OTAI Systems on the road meeting contractors'),
          portrait('antonio-wilson-founder-otai.jpg', 'Antonio Wilson, founder of OTAI Systems, AI automation for contractors'),
        ],
      },
      { type: 'h2', text: 'AI agent vs. automation: the real difference' },
      {
        type: 'ul',
        items: [
          'An automation follows fixed steps. It is predictable and it does exactly what it was built to do.',
          'An AI agent makes decisions. It is flexible and it handles situations a fixed script cannot.',
          'An agentic system combines both: automation for structure, agents for judgment.',
        ],
      },
      { type: 'h2', text: 'How LLMs, agents, and automations work together' },
      { type: 'p', text: 'They are not competitors. They stack.' },
      {
        type: 'ul',
        items: [
          'Use an LLM to communicate and construct the plan. It tells you what can be automated and how.',
          'Build agents to handle the one-off tasks the plan uncovers.',
          'Build automations to run the bigger processes that connect everything.',
        ],
      },
      {
        type: 'p',
        text: 'A setup we see work well for a home service contractor: around five simple one-off agents, plus three systems. One system for back end production. One for the front end, everything except sales, because closing stays human. And one for finances. You can build as many as you need and make them as agentic as you want. The structure stays the same.',
      },
      {
        type: 'img',
        src: '/images/blog/antonio-wilson-building-automations.jpg',
        alt: 'Antonio Wilson building workflow automation for home service companies',
        width: 960,
        height: 1280,
      },
      { type: 'h2', text: 'What this looks like for home service contractors' },
      {
        type: 'ul',
        items: [
          'Roofing: an AI receptionist books inspections from storm calls while your crews are on roofs, and an automation follows up on every open estimate.',
          'HVAC: an AI voice agent handles after hours and peak season calls, and an automation sends maintenance reminders to past customers.',
          'Plumbing: an AI phone agent triages emergencies and books the job, and missed call text back catches anything that slips through.',
          'Painting: a speed to lead system texts new leads in seconds, and an automation sends the quote, follows up, and requests the review.',
          'Landscaping: seasonal reactivation campaigns bring past customers back every spring without anyone picking up the phone.',
          'Remodeling and carpentry: backend automation handles documents, change orders, invoicing, and client updates so the project manager can manage projects.',
        ],
      },
      { type: 'h2', text: 'Build it so it cannot fail' },
      {
        type: 'p',
        text: 'The best AI system is not the smartest one. It is the one that always runs the way you want it to. Your numbers are set in place. Your rules are defined. Your systems are automated. That way you are not wasting time, your agents are handling the repetitive work, and there are no errors from relying on an LLM to guess right.',
      },
      {
        type: 'p',
        text: 'The LLM guides. The agents and automations execute. Keep it in that order and you get a business that runs whether you are on a job site, on a sales call, or asleep.',
      },
      {
        type: 'gallery',
        images: [
          portrait('antonio-wilson-client-dinner.jpg', 'Antonio Wilson, OTAI Systems AI automation agency in Michigan'),
          portrait('antonio-wilson-reviewing-systems.jpg', 'Antonio Wilson reviewing AI systems built for contractors'),
        ],
      },
      { type: 'h2', text: 'Where to start' },
      {
        type: 'p',
        text: 'Pick the one task that costs you the most time or money right now. For most home service contractors that is missed calls or slow follow up. Build one agent for it. Once it runs without failing, build the full system around it.',
      },
      {
        type: 'p',
        text: 'If you want us to map it out for your business, book a strategy call. We work with contractors across Michigan and the United States, and we will tell you exactly which agents and systems we would build first.',
      },
      {
        type: 'img',
        src: '/images/blog/antonio-at-work.jpg',
        alt: 'Antonio Wilson, founder of OTAI Systems, at work on a client build',
        width: 960,
        height: 1280,
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
