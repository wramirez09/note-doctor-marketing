import { pageMetadata } from "@/config/seo";
import { API_KEYS_URL, DOCS_URL, MCP_ENDPOINT_URL, MCP_GUIDE_URL } from "@/config/apiLaunch";
import { ScrollReveal } from "@/components/home-v2/client";
import { ArrowIcon, GhostCta, PrimaryCta, SectionLabel } from "@/components/home-v2/primitives";
import {
  Callout,
  Card,
  Chip,
  CodePanel,
  CtaBand,
  Eyebrow,
  Grad,
  h1Class,
  h2Class,
  InfoNote,
  Lead,
  PageHero,
  ScopeChips,
  TextLink,
  TickList,
} from "@/components/redesign/parts";

export const metadata = pageMetadata({
  title: "Prior Authorization Screening API | NoteDoctor.AI",
  description:
    "Send a case from your EHR or internal tools and get a structured prior authorization determination back over HTTPS. Scoped API keys and MCP access.",
  path: "/developers/",
});

const curlSample = [
  "# Screen a case for prior authorization",
  "curl {b:https://app.notedoctor.ai/api/v1/agents} \\",
  '  -H "Authorization: Bearer $NOTEDOCTOR_API_KEY" \\',
  '  -H "Content-Type: application/json" \\',
  "  -d '{",
  '    "messages": [{ "role": "user",',
  '      "content": "Is a knee MRI covered for Medicare?" }]',
  "  }'",
  "",
  "# => 200 OK (abridged)",
  "{",
  '  "threadId": "b1d9f0c2-7e4a-…",',
  '  "messages": [ …, {',
  '    "role": "assistant",',
  '    "content": {',
  '      "priorAuthRequired": {b:"CONDITIONAL"},',
  '      "summary": { "determination": {b:"more_info_needed"} }',
  "    }",
  "  } ]",
  "}",
];

const mcpSample = [
  "# Add the server once. It's remote, so there's nothing to install",
  "claude mcp add --transport http {b:notedoctor} \\",
  `  ${MCP_ENDPOINT_URL} \\`,
  '  --header "Authorization: Bearer $NOTEDOCTOR_API_KEY"',
  "",
  "# Then ask, in whatever client you connected",
  "> Does BCBS TX require prior auth for a lumbar MRI",
  "  on a patient with 6 weeks of failed conservative therapy?",
  "",
  "# => {b:run_prior_auth_screening}: determination, criteria,",
  "#    codes, documentation checklist, policies cited",
];

const apis = [
  {
    name: "Agents",
    scope: "agents",
    body: "Run the coverage research agent over Medicare NCDs, LCDs and LCAs, commercial guidelines and the web. Get back a structured determination: criteria, codes, required documentation and what's missing.",
    endpoints: [["POST", "/api/v1/agents"]],
  },
  {
    name: "Chat",
    scope: "chat",
    body: "The same research, answered as readable markdown instead of typed fields. Take a single JSON reply, or add stream: true for a token stream.",
    endpoints: [["POST", "/api/v1/chat"]],
  },
];

// Unscoped account endpoints, per the API docs: any key can call them.
const account = [
  { method: "GET", endpoint: "/api/v1/me", d: "The calling key's org, environment, scopes and rate-limit tier." },
  { method: "GET", endpoint: "/api/v1/usage", d: "Your organization's request totals for the current month, by agents, chat and MCP." },
];

const steps = [
  { n: "01", t: "Issue a scoped key", d: "Create a live or test key on your API Keys page, pick its scopes, and copy the secret. It's shown once." },
  { n: "02", t: "Send a case", d: "POST the clinical question to /api/v1/agents: the service, diagnosis, payer and relevant history. No patient identifiers." },
  { n: "03", t: "Act on the determination", d: "Read whether prior auth is required, which criteria are met and what documentation is missing, then fix the note before you submit." },
];

const tools = [
  { name: "run_prior_auth_screening", scopes: ["agents"], d: "The whole determination in one call: is prior auth required, the criteria behind it, CPT/ICD-10 codes, documentation to gather, and the policies cited." },
  { name: "medicare_multi_search", scopes: ["agents", "chat"], d: "Search NCDs, LCDs and Local Coverage Articles together, the same corpora the agent researches." },
  { name: "commercial_guidelines_search", scopes: ["agents", "chat"], d: "Search commercial payer medical policy for the guideline that governs a service." },
  { name: "policy_content_extractor", scopes: ["agents", "chat"], d: "Pull the criteria text out of a payer policy document you already have a URL for." },
  { name: "whoami · usage", scopes: [], d: "Confirm which org, environment and scopes a key carries, and see your organization's request totals for the month." },
];

// Sample rows for the key-management mock. Illustrative, not real keys or people.
const keys = [
  { name: "Production EHR sync", env: "live", secret: "sk_live_••••c71b", scopes: ["agents", "chat"], created: "Created Jan 12, 2026" },
  { name: "Billing worklist reader", env: "live", secret: "sk_live_••••aa30", scopes: ["chat"], created: "Created Mar 3, 2026" },
  { name: "Integration tests", env: "test", secret: "sk_test_••••9930", scopes: ["agents", "chat"], created: "Created Feb 1, 2026" },
];

const trust = [
  {
    t: "No identifiers needed",
    d: "Coverage checks need clinical details, not who the patient is. NoteDoctor.AI is not a HIPAA business associate and does not sign BAAs, so leave names, dates of birth and member IDs out.",
  },
  { t: "Server-side secrets", d: "Keys are shown once and can't be recovered. Scope them narrowly and store them in a secrets manager." },
  { t: "Observable", d: "Every request is attributed to a key and surfaced in logs, so you can trace a determination back to its caller." },
];

export default function DevelopersPage() {
  return (
    <main className="relative z-10">
      <PageHero>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-[72px]">
          <div className="min-w-0">
            <Eyebrow pill="Public beta">Developer platform</Eyebrow>
            <h1 className={`${h1Class} max-w-[12ch] text-[clamp(40px,4.6vw,60px)]`}>
              The screening engine, <Grad>as an API.</Grad>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              Send a case from your EHR or internal tools and get a structured prior authorization determination back.
              It&apos;s the same research our clinical users run, over HTTPS with scoped API keys.
            </p>
            <InfoNote>
              API access is included with NoteDoctor Pro at no extra cost. Issue a key from your dashboard and start
              building today.
            </InfoNote>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryCta href={API_KEYS_URL}>
                Get an API key
                <ArrowIcon />
              </PrimaryCta>
              <GhostCta href={DOCS_URL}>Read the docs</GhostCta>
            </div>
          </div>
          <CodePanel lines={curlSample} tabs={["curl", "node", "python"]} />
        </div>
      </PageHero>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>What&apos;s shipping</SectionLabel>
          <h2 className={h2Class}>Two APIs, two scopes.</h2>
          <Lead className="mt-5 max-w-[54ch]">Every key you issue is scoped to exactly what the integration needs, nothing more.</Lead>
          <ScrollReveal className="mt-12 grid gap-4 lg:grid-cols-2">
            {apis.map((api) => (
              <Card key={api.name} className="p-8">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="m-0 text-[22px] font-bold tracking-[-0.015em]">{api.name}</h3>
                  <Chip>{api.scope}</Chip>
                </div>
                <p className="mt-3 text-[15.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                  {api.body}
                </p>
                <div className="mt-6 flex flex-col gap-2">
                  {api.endpoints.map(([method, path]) => (
                    <div
                      key={path}
                      className="flex items-center gap-3 rounded-lg border px-3 py-2.5 font-mono text-[13px]"
                      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
                    >
                      <span className="min-w-[36px] text-[11px] font-bold tracking-[0.04em]" style={{ color: "var(--blue-mid)" }}>
                        {method}
                      </span>
                      <span>{path}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </ScrollReveal>
          <Card hover={false} className="mt-4 flex flex-wrap items-start gap-x-10 gap-y-5 p-8">
            <div className="min-w-0 flex-[0_1_260px]">
              <div className="flex items-center gap-3">
                <h3 className="m-0 text-[19px] font-bold tracking-[-0.015em]">Account and usage</h3>
                <ScopeChips scopes={[]} />
              </div>
              <p className="mt-2.5 text-[15px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                Two read-only endpoints every key can call.
              </p>
            </div>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
              {account.map((e) => (
                <div
                  key={e.endpoint}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border px-3 py-2.5"
                  style={{ borderColor: "var(--border)", background: "var(--surface)" }}
                >
                  <span className="min-w-[36px] font-mono text-[11px] font-bold tracking-[0.04em]" style={{ color: "var(--blue-mid)" }}>
                    {e.method}
                  </span>
                  <span className="min-w-[124px] font-mono text-[13px]">{e.endpoint}</span>
                  <span className="min-w-0 flex-[1_1_240px] text-[14px] leading-[1.5]" style={{ color: "var(--muted)" }}>
                    {e.d}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="px-6 py-24" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>How it works</SectionLabel>
          <h2 className={h2Class}>Live in an afternoon.</h2>
          <ScrollReveal className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <Card key={s.n} hover={false} className="p-7">
                <p className="m-0 font-mono text-[12px] tracking-[0.08em]" style={{ color: "var(--blue-mid)" }}>
                  {s.n}
                </p>
                <h3 className="mt-3.5 text-[20px] font-bold tracking-[-0.015em]">{s.t}</h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.65]" style={{ color: "var(--muted)" }}>
                  {s.d}
                </p>
              </Card>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-10 flex items-center gap-3.5 font-mono text-[12px] uppercase tracking-[0.12em]" style={{ color: "var(--blue-mid)" }}>
            <span>Model Context Protocol</span>
            <Chip>Available now</Chip>
            <span aria-hidden="true" className="h-px flex-1" style={{ background: "var(--border)" }} />
          </p>
          <h2 className={`${h2Class} max-w-[20ch]`}>Or skip the integration entirely.</h2>
          <Lead className="mt-5 max-w-[64ch]">
            The same engine is published as an MCP server, so Claude Code, Claude Desktop, Cursor and any other MCP client
            can research coverage and run a full screening directly. Point your client at one URL with your existing API
            key. There&apos;s no SDK, no package to install, and nothing to deploy.
          </Lead>
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              {tools.map((tool, i) => (
                <div
                  key={tool.name}
                  className={`flex flex-wrap gap-x-6 gap-y-2 py-[18px] ${i < tools.length - 1 ? "border-b" : ""}`}
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="min-w-0 flex-[0_1_250px]">
                    <p className="m-0 break-words font-mono text-[13.5px] font-semibold">{tool.name}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <ScopeChips scopes={tool.scopes} />
                    </div>
                  </div>
                  <p className="m-0 min-w-0 flex-[1_1_280px] text-[15px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                    {tool.d}
                  </p>
                </div>
              ))}
            </div>
            <div className="min-w-0">
              <CodePanel lines={mcpSample} tabs={["claude code", "any mcp client"]} />
              <TickList
                items={[
                  "Remote server: one URL, no package to install or host",
                  "Uses the API key you already have, with the same agents and chat scopes",
                  "A tool your key can't use is never listed, so it can't be called and refused",
                  "Test keys work exactly like live keys",
                ]}
              />
              <Callout>
                Send clinical details only: no names, dates of birth or member IDs. A tool call also travels into your MCP
                client&apos;s model context on the way.
              </Callout>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <PrimaryCta href={MCP_GUIDE_URL}>
              Read the MCP guide
              <ArrowIcon />
            </PrimaryCta>
            <TextLink href={API_KEYS_URL}>Get an API key</TextLink>
          </div>
        </div>
      </section>

      <section className="px-6 py-24" style={{ background: "var(--bg2)" }}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-[72px]">
          <div className="min-w-0">
            <SectionLabel>Key management</SectionLabel>
            <h2 className={h2Class}>Keys you can govern.</h2>
            <Lead className="mt-5 max-w-[54ch]">
              Every key is created, scoped, rotated and revoked from your organization&apos;s dashboard, with an audit trail
              of who issued what.
            </Lead>
            <TickList
              items={[
                "Live and test keys, each fixed to one environment at creation",
                "Per-key scopes limited to agents and chat",
                "Revoke any key from your API Keys page",
                "Idempotency keys make retries safe",
              ]}
            />
            <div className="mt-8">
              <GhostCta href={API_KEYS_URL}>Open key management</GhostCta>
            </div>
          </div>
          <figure className="m-0 min-w-0">
            <div className="overflow-hidden rounded-2xl border" style={{ borderColor: "var(--line-strong)", background: "var(--bg-card)", boxShadow: "var(--shadow-lift)" }}>
              <div className="flex items-center justify-between gap-3 border-b px-5 py-4" style={{ borderColor: "var(--border)" }}>
                <span className="text-[15px] font-bold">Your keys</span>
                <span className="font-mono text-[12px]" style={{ color: "var(--muted)" }}>
                  3 active
                </span>
              </div>
              {keys.map((k, i) => (
                <div
                  key={k.secret}
                  className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-5 py-4 ${i < keys.length - 1 ? "border-b" : ""}`}
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="min-w-0">
                    <p className="m-0 flex items-center gap-2 text-[14.5px] font-semibold">
                      {k.name}
                      <span className="rounded-full border px-[7px] py-px font-mono text-[10.5px] font-medium" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
                        {k.env}
                      </span>
                    </p>
                    <p className="mt-1 text-[12.5px]" style={{ color: "var(--muted)" }}>
                      {k.created}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[12.5px]" style={{ color: "var(--muted)" }}>
                      {k.secret}
                    </span>
                    <ScopeChips scopes={k.scopes} />
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="mt-3.5 font-mono text-[11.5px] tracking-[0.04em]" style={{ color: "var(--muted)" }}>
              Illustrative example of the API Keys page.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>Trust</SectionLabel>
          <h2 className={`${h2Class} max-w-[20ch]`}>Built to work without patient identifiers.</h2>
          <ScrollReveal className="mt-12 grid gap-4 md:grid-cols-3">
            {trust.map((t) => (
              <Card key={t.t} hover={false} className="p-7">
                <h3 className="m-0 text-[19px] font-bold tracking-[-0.015em]">{t.t}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.65]" style={{ color: "var(--muted)" }}>
                  {t.d}
                </p>
              </Card>
            ))}
          </ScrollReveal>
          <Callout className="mt-6">
            Test keys run the same research as live keys, so treat test traffic like production: clinical details only,
            never patient identifiers.
          </Callout>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Start screening from <Grad>your own stack.</Grad>
          </>
        }
        body="Public beta is open to existing NoteDoctor.AI organizations. Issue a test key and send your first case today."
      >
        <PrimaryCta href={API_KEYS_URL} size="lg">
          Get an API key
          <ArrowIcon />
        </PrimaryCta>
        <GhostCta href={DOCS_URL}>Read the docs</GhostCta>
      </CtaBand>
    </main>
  );
}
