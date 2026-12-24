import { IDENTITY } from "@philippnagel/design/tokens";
import { STATIONS } from "./walk";

export interface Chapter {
  /** short label for the rail */
  tag: string;
  title: string;
  /** the problem a metering operator has here */
  body: string;
  /** what I did about it, shown under its own label */
  did?: string;
  /** one big figure for the card, and what it counts; only where it says something about my work */
  stat?: [string, string];
  /** canvas abbreviations spelled out */
  terms?: [string, string][];
  /** one line of track record, shown on the contact card */
  proof?: string;
  /** what I can be hired for, shown on the contact card */
  offers?: string[];
  /** worked examples, shown in the simple view and the hidden text, not on the card */
  cases?: { title: string; text: string }[];
}

/** Contact address; `src/index.html` repeats it for readers without JavaScript. */
export const EMAIL = IDENTITY.email;

/** One chapter per station along the path, written for German metering operators (MSBs). */
export const chapters: Chapter[] = [
  {
    tag: "Hello",
    stat: ["500,000+", "smart meters on the platform I co-built"],
    title: "I get smart meter rollouts running at scale",
    body: "For German metering operators: rollout, gateway management and market communication, from someone who has built and run all three.",
  },
  {
    tag: "Grid",
    stat: ["~10M", "market messages a week"],
    title: "Rollouts stall in the data",
    body: "Hanging meters is the visible part. Behind it, every new meter adds market messages, and every failed one lands on somebody's desk.",
    did: "Built automated EDIFACT/AS4 pipelines for GPKE, WiM and MPES. Volume grew without headcount growing to match.",
    terms: [["TRAFO", "transformer"]],
  },
  {
    tag: "Storage",
    title: "Batteries bring harder metering",
    body: "A battery behind a customer's grid connection can only sell into the market if its metering and settlement hold up.",
    did: "Worked this through for Japan, across TEPCO, Kansai and Chubu: which meters the law accepts, and how charging and discharging are settled.",
    terms: [
      ["BESS", "battery energy storage system"],
      ["PCS", "power conversion system"],
      ["EMS", "energy management system"],
      ["TRAFO", "transformer"],
    ],
  },
  {
    tag: "Data center",
    stat: ["6–7", "commercial metering operators on one platform"],
    title: "Many operators, one platform",
    body: "Running your own gateway platform is expensive. Sharing one only works if your certification stays yours.",
    did: "Co-built MakoFlow, a multi-tenant gateway management platform on DLMS/COSEM, with regulatory certification per operator.",
    terms: [
      ["UPS", "uninterruptible power supply"],
      ["GEN", "backup generator"],
      ["TRAFO", "transformer"],
    ],
  },
  {
    tag: "Metering point",
    title: "The rules keep moving",
    body: "§14a EnWG and the MsbG expect chargers, heat pumps and rooftop PV to be controllable and billable. Your processes have to keep up.",
    did: "Represented metering in BNetzA, BDEW and VDE FNN working groups, with input on rollout duties, BSI TR-03109 and gateway certification.",
    terms: [
      ["DSO", "distribution system operator"],
      ["EV", "electric vehicle"],
    ],
  },
  {
    tag: "Meter cabinet",
    stat: ["20", "people in the service team I built from a small core"],
    title: "Installed is not in operation",
    body: "A gateway on the wall is only a cost until it is commissioned and sends valid data.",
    did: "Led rollout operations end to end: site surveys, installer dispatch, gateway commissioning and data validation.",
    terms: [
      ["WAN", "wide-area network"],
      ["GW", "gateway"],
      ["SUB", "sub-meter"],
    ],
  },
  {
    tag: "Protocol frame",
    title: "Every field has to be right",
    body: "One wrong address or OBIS code and the reading is worthless. Integrations fail in details like these.",
    did: "Mapped ECHONET Lite to DLMS/COSEM, the standard under German gateways, and delivered a working proof of concept for a client.",
    terms: [
      ["HDR", "header"],
      ["ADDR", "address"],
      ["OBIS", "object identification code"],
      ["CRC", "checksum"],
    ],
  },
  {
    tag: "Contact",
    stat: [
      "2",
      "metering companies co-founded, both acquired by Hausheld AG in 2025",
    ],
    title: "Let's get your rollout moving",
    body: "Bring me the rollout, gateway or MaKo problem that is stuck. A first call is 30 minutes, no pitch.",
    proof:
      "9+ years · 500k+ meters · ~10M messages/week · BNetzA / BDEW / VDE FNN committees",
    offers: [
      "Rollout stuck? Commissioning, gateway lifecycle and data validation, end to end",
      "MaKo backlog? EDIFACT/AS4 automation for GPKE, WiM and MPES",
      "Choosing or buying a platform? Architecture, certification and technical due diligence",
      "Also: battery storage metering and EU–Japan data access",
    ],
    cases: [
      {
        title: "Gateway management for commercial metering operators",
        text: "Built MakoFlow on DLMS/COSEM: a multi-tenant platform running about 500,000 smart meters for 6–7 commercial metering operators, including a company of Octopus Energy Group and Inexogy, with regulatory certification per operator.",
      },
      {
        title: "Rollout and service operations, since 2017",
        text: "Led smart meter rollouts end to end, first at Discovergy, then at Mako365: site surveys, installer dispatch, gateway commissioning and data validation. Built the service organisation from a core team to 20 people, and co-led the automation that took market communication to about 10 million messages a week without headcount growing to match.",
      },
      {
        title: "Acquisition by Hausheld, 2025",
        text: "Mako365 and Mako Software, two sister companies I co-founded, were acquired together by Hausheld AG in November 2025. I ran the technical and operational due diligence.",
      },
      {
        title: "Behind-the-meter battery in Japan, 2026",
        text: "Worked out whether a large battery behind a consumer's grid connection can also sell into the market, checked across TEPCO, Kansai and Chubu: the interconnection requirements, which metering the Measurement Act allows (certified child meters with agreed allocation, not differential metering), and how charging and discharging split across two balancing groups for JEPX and imbalance settlement.",
      },
      {
        title: "Japanese smart-metering data access, 2025",
        text: "For a Japanese energy consultancy: mapped the B-route data pipeline and SMDSA intermediary access to EU conventions, identified the ECHONET Lite ↔ DLMS/COSEM translation requirements, and delivered a working proof of concept for HES/MDMS integration. Also compared METI/ANRE AMI policy with the EU SMGW governance model.",
      },
    ],
  },
];

if (chapters.length !== STATIONS.length)
  throw new Error("one chapter per station");

/** Label over a chapter title; the stops between hello and contact are numbered. */
export const tagOf = (i: number) =>
  i > 0 && i < chapters.length - 1
    ? `0${i} / ${chapters[i]!.tag}`
    : chapters[i]!.tag;

/** The chapters as real text, visually hidden: for screen readers and search, and written into the HTML at build time. */
export const srHtml = () =>
  `<div class="sr">${chapters
    .map(
      (c) =>
        `<h2>${c.title}</h2><p>${c.body}</p>` +
        didHtml(c) +
        (c.proof ? `<p>${c.proof}</p>` : "") +
        (c.offers?.length
          ? `<ul>${c.offers.map((o) => `<li>${o}</li>`).join("")}</ul>`
          : "") +
        casesHtml(c) +
        (c.terms?.length
          ? `<p>${c.terms.map(([a, b]) => `${a}: ${b}`).join("; ")}</p>`
          : ""),
    )
    .join("")}</div>`;

const CTA = `<div class="cta"><a class="btn pri" href="https://cal.com/nagel">Book a call</a><a class="btn" href="mailto:${EMAIL}">Email</a><a class="btn" href="https://www.linkedin.com/in/philippnagel/" rel="me">LinkedIn</a></div>`;

export const LEGAL = `<a href="./impressum.html">Impressum</a> · <a href="./datenschutz.html">Datenschutz</a>`;

/** Label of the `did` line, on the card and in the plain text. */
export const DID = "What I did";
const didHtml = (c: Chapter) =>
  c.did ? `<p class="did"><b>${DID}</b> ${c.did}</p>` : "";

const casesHtml = (c: Chapter) =>
  c.cases?.length
    ? c.cases.map((k) => `<h3>${k.title}</h3><p>${k.text}</p>`).join("")
    : "";

const list = (c: Chapter) =>
  c.offers?.length
    ? `<ul>${c.offers.map((o) => `<li>${o}</li>`).join("")}</ul>`
    : "";

/** The chapters as a plain reading page, for the simple view, and the no-JavaScript fallback (written into the HTML at build time). Services and proof sit right after the intro, so a buyer reaches them without reading the whole tour. */
export const simpleHtml = () => {
  const last = chapters.length - 1;
  const section = (c: Chapter, i: number) => {
    const h = i ? 2 : 1;
    return (
      `<section><small>${tagOf(i)}</small><h${h}>${c.title}</h${h}><p>${c.body}</p>` +
      didHtml(c) +
      (c.terms?.length
        ? `<p class="terms">${c.terms.map(([a, b]) => `<b>${a}</b> ${b}`).join(" · ")}</p>`
        : "") +
      (i === last ? CTA : "") +
      `</section>`
    );
  };
  const services = chapters[last]!;
  return (
    section(chapters[0]!, 0) +
    `<section id="services"><small>Services</small><h2>What I do for metering operators</h2>` +
    (services.proof ? `<p class="proof">${services.proof}</p>` : "") +
    list(services) +
    casesHtml(services) +
    CTA +
    `</section>` +
    chapters
      .slice(1)
      .map((c, i) => section(c, i + 1))
      .join("") +
    `<footer class="legal">${LEGAL}</footer>`
  );
};
