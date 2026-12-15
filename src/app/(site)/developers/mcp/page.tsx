import Link from "next/link";
import type { ReactNode } from "react";
import { pageMetadata } from "@/config/seo";
import { API_KEYS_URL, DEVELOPERS_URL, MCP_ENDPOINT_URL } from "@/config/apiLaunch";
import { ArrowIcon, GhostCta, PrimaryCta } from "@/components/home-v2/primitives";
import {
  Callout,
  Card,
  CodePanel,
  CtaBand,
  Eyebrow,
  Grad,
  h1Class,
  InfoNote,
  InlineCode,
  MonoLabel,
  PageHero,
  ScopeChips,
  TickList,
} from "@/components/redesign/parts";

export const metadata = pageMetadata({
  title: "Prior Auth MCP Server for Claude & Cursor | NoteDoctor.AI",
  description:
    "Connect Claude Code, Claude Desktop, Cursor or any MCP client to NoteDoctor.AI coverage research and prior authorization screening.",
  path: "/developers/mcp/",
});

const claudeCode = [
  "# One command, then it's available in every session",
  "claude mcp add --transport http {b:notedoctor} \\",
  `  ${MCP_ENDPOINT_URL} \\`,
  '  --header "Authorization: Bearer $NOTEDOCTOR_API_KEY"',
];

const heroSample = [
  ...claudeCode,
  "",
  "# Then ask, in whatever client you connected",
  "> Does BCBS TX require prior auth for a lumbar MRI",
  "  on a patient with 6 weeks of failed conservative therapy?",
];

const clientConfig = [
  "{",
  '  "mcpServers": {',
  '    {b:"notedoctor"}: {',
  `      "url": "${MCP_ENDPOINT_URL}",`,
  '      "headers": {',
  '        "Authorization": "Bearer sk_live_…"',
  "      }",
  "    }",
  "  }",
  "}",
];

const result = [
  "{",
  '  "threadId": "3f9a…",',
  '  "artifact": {',
  "    // determination, criteria, CPT/ICD-10 codes,",
  "    // documentation checklist, policies cited",
  "  },",
  '  "text": "…"',
  "}",
];

const toc = [
  { id: "what-it-is", label: "What it is" },
  { id: "connect", label: "Connect a client" },
  { id: "tools", label: "The tools" },
  { id: "choosing", label: "Which tool to reach for" },
  { id: "screening", label: "Running a screening" },
  { id: "keys", label: "Keys and scopes" },
  { id: "phi", label: "What not to send" },
];

const tools = [
  {
    name: "run_prior_auth_screening",
    scopes: ["agents"],
    d: "The full determination. The agent researches Medicare and commercial coverage itself and returns a structured artifact: whether prior auth is required, the criteria behind it, CPT/ICD-10 codes, the documentation to gather, and the policies it cited.",
    when: "You want an answer, not source documents.",
  },
  { name: "medicare_multi_search", scopes: ["agents", "chat"], d: "Searches NCDs, LCDs and Local Coverage Articles together and returns the top matches.", when: "The starting point for any Medicare coverage question." },
  { name: "ncd_coverage_search", scopes: ["agents", "chat"], d: "National Coverage Determinations only.", when: "The question is explicitly national, or you need the national rule behind a local policy you already found." },
  { name: "local_lcd_search", scopes: ["agents", "chat"], d: "Local Coverage Determinations, which vary by MAC jurisdiction.", when: "Coverage turns on where the patient is." },
  { name: "local_coverage_article_search", scopes: ["agents", "chat"], d: "Local Coverage Articles: the billing and coding detail attached to an LCD.", when: "You have the policy and need the codes that go with it." },
  { name: "medicare_policy_detail", scopes: ["agents", "chat"], d: "The full record for one policy you already have an identifier for.", when: "Following up on a specific search hit." },
  { name: "commercial_guidelines_search", scopes: ["agents", "chat"], d: "Searches commercial payer medical policy for the guideline governing a service.", when: "The payer is not Medicare." },
  { name: "policy_content_extractor", scopes: ["agents", "chat"], d: "Pulls criteria text out of a payer policy document at a URL.", when: "You already have the policy PDF and want the criteria, not the whole document." },
  { name: "search · fetch", scopes: ["agents", "chat"], d: "Free-text search across NCDs and commercial guidelines, then one result in full by its id.", when: "You're working in ChatGPT deep research, which uses this pair." },
  { name: "whoami", scopes: [], d: "The org, environment, scopes and rate-limit tier behind the connected key.", when: "Confirming whether you're on a test or live key." },
  { name: "usage", scopes: [], d: "Your organization's request totals for the current month, split into agents, chat and MCP. Calling it isn't counted.", when: "Checking consumption without opening the dashboard." },
];

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="m-0 scroll-mt-28 pt-[72px] text-[clamp(26px,2.6vw,34px)] font-extrabold leading-[1.15] tracking-[-0.025em]">
      {children}
    </h2>
  );
}

function P({ children, className = "mt-4" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`max-w-[68ch] text-[16.5px] leading-[1.7] ${className}`} style={{ color: "var(--muted)" }}>
      {children}
    </p>
  );
}

export default function McpGuidePage() {
  return (
    <main className="relative z-10">
      <PageHero>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-[72px]">
          <div className="min-w-0">
            <Link href={DEVELOPERS_URL} className="inline-flex items-center gap-1.5 text-[14px] font-medium no-underline" style={{ color: "var(--muted)" }}>
              ← Developer platform
            </Link>
            <div className="mt-7">
              <Eyebrow>MCP guide</Eyebrow>
            </div>
            <h1 className={`${h1Class} max-w-[13ch] text-[clamp(40px,4.6vw,60px)]`}>
              Coverage answers, <Grad>inside your assistant.</Grad>
            </h1>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.6]" style={{ color: "var(--muted)" }}>
              How to connect an MCP client to NoteDoctor.AI and get real coverage answers out of it: what each tool does,
              when to reach for it, and what belongs in a request.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryCta href={API_KEYS_URL}>
                Get an API key
                <ArrowIcon />
              </PrimaryCta>
              <GhostCta href={DEVELOPERS_URL}>See the REST API</GhostCta>
            </div>
          </div>
          <CodePanel lines={heroSample} tabs={["claude code"]} />
        </div>
      </PageHero>

      <section className="border-t px-6 pb-24 pt-6" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto grid max-w-[1100px] gap-x-[72px] lg:grid-cols-[220px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28 pt-[72px]">
              <MonoLabel>On this page</MonoLabel>
              <div className="mt-4 flex flex-col border-l" style={{ borderColor: "var(--border)" }}>
                {toc.map((t) => (
                  <a key={t.id} href={`#${t.id}`} className="py-[7px] pl-4 text-[14px] no-underline transition-colors hover:text-[var(--text)]" style={{ color: "var(--muted)" }}>
                    {t.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          <div className="min-w-0 max-w-[760px]">
            <H2 id="what-it-is">What it is</H2>
            <P>
              MCP, the Model Context Protocol, is how an AI assistant reaches a tool it doesn&apos;t ship with. Our MCP
              server publishes the research and screening engine behind NoteDoctor.AI to any MCP client, so a provider
              working in Claude or Cursor can ask a coverage question and get our answer back without anyone writing an
              integration.
            </P>
            <P>
              It&apos;s the same engine as the REST API on the{" "}
              <Link href={DEVELOPERS_URL} style={{ color: "var(--blue-mid)" }}>
                developer platform
              </Link>
              , reached a different way. The REST API is for software you&apos;re building. MCP is for the assistant
              you&apos;re already working in. Both use the same key and the same limits, so the choice is about where the
              work happens, not about capability.
            </P>
            <P>
              The server is remote: one HTTPS endpoint we host. There&apos;s no package to install, nothing to run locally,
              and no version to keep current.
            </P>

            <H2 id="connect">Connect a client</H2>
            <P>
              A client you configure yourself needs two things: the endpoint URL and an Authorization header carrying your
              API key. Issue the key from your dashboard first; a test key works everywhere a live key does.
            </P>
            <CodePanel lines={claudeCode} tabs={["claude code"]} className="mt-6" />
            <P className="mt-7">
              Clients configured by file, including Claude Desktop and Cursor, take the same values as JSON. The server name
              is yours to choose; it&apos;s what you&apos;ll see the tools grouped under.
            </P>
            <CodePanel lines={clientConfig} title="mcp client config" className="mt-6" />
            <P className="mt-7">
              In claude.ai, Claude Desktop and ChatGPT you can skip the key: add NoteDoctor.AI as a custom connector at the
              same URL and sign in with your NoteDoctor.AI account. A connector works on your own account, with the same
              tools as a key that has both scopes.
            </P>
            <InfoNote className="mt-6">
              Raise your tool timeout before your first screening. A full run takes 45–65 seconds, and many clients give up
              at 60. In Claude Code, set <InlineCode>MCP_TOOL_TIMEOUT=300000</InlineCode>. The search tools return in
              seconds and need no change.
            </InfoNote>

            <H2 id="tools">The tools</H2>
            <P>
              Twelve tools in three groups: one that answers a question outright, nine that search or read the underlying
              sources, and two that describe the key itself. The chips show the API-key scope each one needs. A tool your key
              isn&apos;t scoped for is never listed, so it can&apos;t be called and refused.
            </P>
            <div className="mt-6 border-t" style={{ borderColor: "var(--border)" }}>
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
                  <div className="min-w-0 flex-[1_1_300px]">
                    <p className="m-0 text-[15px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                      {tool.d}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.6]">
                      <span style={{ color: "var(--muted)" }}>Reach for it when:</span> {tool.when}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <H2 id="choosing">Which tool to reach for</H2>
            <P>
              In practice your client picks, and it picks well when the question is specific. The distinction that matters
              most is between wanting a decision and wanting a document.
            </P>
            <TickList
              className="mt-5"
              size="text-[15.5px]"
              items={[
                "Ask in clinical terms: service, diagnosis, payer, and what's already been tried.",
                "Name the payer and the state. Local coverage varies by MAC jurisdiction, and the answer changes with it.",
                "Reach for a screening when you want a decision; reach for a search when you want to read the policy yourself.",
                "Re-send earlier turns to ask a follow-up. The endpoint keeps no history of its own.",
              ]}
            />
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <Card hover={false} className="p-6">
                <MonoLabel>Vague</MonoLabel>
                <p className="mt-3 text-[17px] font-semibold leading-[1.45]">“Is an MRI covered?”</p>
                <p className="mt-2.5 text-[14.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                  Sends the client searching broadly and returns policy you still have to read.
                </p>
              </Card>
              <Card hover={false} className="p-6" style={{ borderColor: "var(--blue-border)" }}>
                <MonoLabel accent>Specific</MonoLabel>
                <p className="mt-3 text-[17px] font-semibold leading-[1.45]">
                  “Does BCBS TX require prior auth for CPT 72148 after six weeks of failed conservative therapy?”
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.6]" style={{ color: "var(--muted)" }}>
                  Gets a determination.
                </p>
              </Card>
            </div>

            <H2 id="screening">Running a screening</H2>
            <P>
              <InlineCode>run_prior_auth_screening</InlineCode> is the one to know. You don&apos;t call it directly: you ask
              your assistant a question and it calls the tool. What comes back is structured, so the client can render it
              rather than paraphrase it.
            </P>
            <CodePanel lines={result} title="what comes back" className="mt-6" />
            <P className="mt-6">
              Two things worth knowing. Identical inputs won&apos;t start a second run: a retry after a client timeout
              returns the first run&apos;s result. And <InlineCode>threadId</InlineCode> groups related runs together in
              reporting; pass it back when a follow-up belongs to the same case.
            </P>

            <H2 id="keys">Keys and scopes</H2>
            <P>
              MCP uses the API key you already have. There&apos;s no separate MCP credential and no new scope to request: the
              tools map onto the agents and chat scopes your key was issued with, because they expose what those scopes
              already grant over REST.
            </P>
            <P>
              A key with neither scope is refused at the endpoint rather than handed a tool list it can&apos;t act on. Rate
              limits and subscription checks are the same ones the REST API applies, and MCP traffic lands in the same
              monthly usage totals: tool calls under mcp, and a screening run under agents, like any other agent run.
            </P>
            <P>
              Test keys behave exactly like live keys. The environment is a label, so you can tell test and live traffic
              apart in usage.
            </P>

            <H2 id="phi">What not to send</H2>
            <Callout className="mt-5">
              <b>Send clinical details only:</b> the service, diagnosis, payer and history. No patient names, dates of
              birth, member IDs or other identifiers.
            </Callout>
            <P>
              Coverage determinations don&apos;t need identifiers to be correct, so leave them out of every request, REST or
              MCP. NoteDoctor.AI is not a HIPAA business associate and does not sign BAAs. An MCP tool call also passes
              through your MCP client and into a third party&apos;s model context on the way.
            </P>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Connect it in <Grad>about a minute.</Grad>
          </>
        }
        body="Issue a key, add the server to your client, and ask your first coverage question."
      >
        <PrimaryCta href={API_KEYS_URL} size="lg">
          Get an API key
          <ArrowIcon />
        </PrimaryCta>
        <GhostCta href={DEVELOPERS_URL}>Developer platform</GhostCta>
      </CtaBand>
    </main>
  );
}
