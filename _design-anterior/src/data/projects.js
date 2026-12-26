export const CATEGORIES = {
  pro: { PT: "Profissional", EN: "Client work", bg: "var(--accent)", fg: "var(--ink)" },
  pessoal: { PT: "Pessoal", EN: "Personal", bg: "var(--sage)", fg: "var(--sage-cream)" },
  estudo: { PT: "Estudo", EN: "Study", bg: "var(--gray)", fg: "var(--ink)" },
};

// Para adicionar projetos: acrescente um objeto aqui. cat: 'pro' | 'pessoal' | 'estudo'.
export const PROJECTS = [
  {
    id: "gestao",
    cat: "pro",
    title: "Gestão Auto",
    year: "2025",
    src: "/images/gestao-auto.png",
    client: "Digital Ventura",
    tags: ["ERP", "SPA"],
    stack: ["SPA", "OpenAPI", "REST"],
    summary: {
      PT: "Front-end de um ERP para o setor automotivo.",
      EN: "Front-end for an automotive ERP.",
    },
    desc: {
      PT: "SPA do módulo front-end de um ERP para o setor automotivo (Digital Ventura), cobrindo fluxos de vendas, faturamento, estoque e cadastros — consumindo uma API própria via contrato OpenAPI, sem lógica de negócio ou persistência local.",
      EN: "Front-end SPA for an automotive ERP (Digital Ventura) covering sales, invoicing, inventory and records — consuming an in-house API through an OpenAPI contract, with no business logic or local persistence.",
    },
    highlights: {
      PT: [
        "Fluxos de vendas, faturamento, estoque e cadastros",
        "Integração tipada via contrato OpenAPI",
        "Sem lógica de negócio nem persistência no cliente",
      ],
      EN: [
        "Sales, invoicing, inventory and records flows",
        "Typed integration via OpenAPI contract",
        "No business logic or persistence on the client",
      ],
    },
    role: { PT: "Desenvolvedor front-end", EN: "Front-end developer" },
    links: [],
  },
  {
    id: "studfy",
    cat: "pessoal",
    title: "Studfy",
    year: "2025",
    src: "",
    client: "",
    tags: ["EdTech", "IA"],
    stack: ["IA"],
    summary: {
      PT: "Sistema de ensino com IA e motor de caderno.",
      EN: "AI learning system with a notebook engine.",
    },
    desc: {
      PT: "Sistema de ensino com IA e motor de caderno.",
      EN: "AI-powered learning system with a notebook engine.",
    },
    highlights: { PT: [], EN: [] },
    role: { PT: "Criador · full-stack", EN: "Creator · full-stack" },
    links: [
      { label: "Demo", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
  {
    id: "mille",
    cat: "pessoal",
    title: "Mille",
    year: "2026",
    src: "",
    client: "",
    tags: ["CRM", "Workspaces"],
    stack: ["SaaS"],
    summary: {
      PT: "CRM completo com foco em workspaces.",
      EN: "Complete CRM built around workspaces.",
    },
    desc: {
      PT: "CRM completo e gestão super minimalista e com foco em workspaces.",
      EN: "A complete CRM and ultra-minimal management tool built around workspaces.",
    },
    highlights: { PT: [], EN: [] },
    role: { PT: "Criador · full-stack", EN: "Creator · full-stack" },
    links: [
      { label: "Demo", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
  {
    id: "estudo1",
    cat: "estudo",
    title: "Projeto de estudo",
    year: "2026",
    src: "",
    client: "",
    tags: ["Estudo"],
    stack: ["Tecnologia"],
    summary: {
      PT: "Exemplo — substitua pelo seu projeto de estudo.",
      EN: "Example — replace with your study project.",
    },
    desc: {
      PT: "Descreva o que você quis praticar, o que construiu e o que aprendeu.",
      EN: "Describe what you practiced, what you built and what you learned.",
    },
    highlights: { PT: [], EN: [] },
    role: { PT: "Estudo individual", EN: "Solo study" },
    links: [{ label: "GitHub", href: "#" }],
  },
];
