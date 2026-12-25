export type BlogImage = { src: string; alt: string; width: number; height: number; caption?: string };

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | ({ type: 'img' } & BlogImage)
  | { type: 'gallery'; images: BlogImage[] }
  | { type: 'callout'; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  date: string;
  updated: string;
  author: string;
  cover: { src: string; alt: string; width: number; height: number };
  keywords: string[];
  readMinutes: number;
  body: BlogBlock[];
  faqs: { question: string; answer: string }[];
};

const portrait = (file: string, alt: string): BlogImage => ({ src: `/images/blog/${file}`, alt, width: 960, height: 1280 });

export const posts: BlogPost[] = [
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
    faqs: [
      {
        question: 'What is the difference between an AI agent and an automation?',
        answer:
          'An automation runs a process across your software using fixed steps, the same way every time. An AI agent is an LLM connected to your tools that decides how to complete a task. The strongest systems for contractors combine both: automation for structure, agents for the steps that need judgment.',
      },
      {
        question: 'Is ChatGPT an AI agent?',
        answer:
          'On its own, ChatGPT is an LLM. You talk to it and it responds. It becomes part of an AI agent when it is connected to your tools, given a goal, and set to run tasks without you asking each time.',
      },
      {
        question: 'Which should a home service contractor start with?',
        answer:
          'Start with an LLM to plan, then build one simple agent for your most expensive problem, usually missed calls or slow follow up. An AI receptionist or missed call text back is the most common first build. Once that runs reliably, build the full automation around it.',
      },
      {
        question: 'How much does AI automation cost for a small business?',
        answer:
          'It depends on the scope. A single AI agent is a focused build with a fixed scope. A fully automated business system is priced by the number of systems and integrations. At OTAI Systems every project is 50% upfront and 50% on completion, and we scope it on the strategy call so you know the number before anything is built.',
      },
      {
        question: 'Do you only work with contractors in Michigan?',
        answer:
          'Michigan is our home base and most of our clients are here, but every system we build is remote-first. We build AI agents and automation for home service contractors anywhere in the United States.',
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
