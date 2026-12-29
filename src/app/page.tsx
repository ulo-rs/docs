import Link from "next/link";
import type { ReactNode } from "react";
import { Mark } from "@/components/brand/mark";
import { LogoRevealHero } from "@/components/brand/logo-reveal-hero";

const DECLARE = `#[injectable]
pub struct Notes {
    #[construct(default)]
    all: Mutex<Vec<Note>>,
}

#[controller]
pub struct NotesController {
    notes: Dep<Notes>,
}

#[handlers]
impl NotesController {
    #[ulo_http::post("/notes")]
    fn create(
        &self,
        Valid(Json(new)): Valid<Json<NewNote>>,
    ) -> Created<Json<Note>> {
        let note = self.notes.add(new.title);
        let at = format!("/notes/{}", note.id);
        Created::at(at, Json(note))
    }
}

#[module(providers = [Notes], controllers = [NotesController])]
pub struct NotesModule;`;

const SERVE = `let app = App::builder(AppModule)
    .runtime(Tokio::current())
    .wire()?
    .connect()
    .await?
    // The only line that names a server.
    .bind(Server::new("0.0.0.0:3000"))
    .listen()
    .await?;

app.serve(shutdown_signal()).await?;`;

/**
 * Attributes carry the meaning in a Ulo file, so they are the only thing
 * tinted. Matched by line rather than by a bracket-balancing regex, because
 * `#[module(controllers: [X], providers: [Y])]` nests brackets.
 */
function highlight(line: string): ReactNode {
  const trimmed = line.trimStart();
  if (trimmed === "") return " ";
  if (trimmed.startsWith("//"))
    return <span className="text-fd-muted-foreground">{line}</span>;
  if (trimmed.startsWith("#["))
    return <span className="text-brand">{line}</span>;
  return line;
}

function Code({ code, label }: { code: string; label: string }) {
  return (
    <figure className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-fd-card">
      <figcaption className="border-b px-4 py-2 font-mono text-xs tracking-wide text-fd-muted-foreground">
        {label}
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>
          {code.split("\n").map((line, i) => (
            <span key={i} className="block">
              {highlight(line) ?? " "}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}

function Section({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-6 border-t py-14">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-balance">
          {title}
        </h2>
        {lede ? (
          <p className="max-w-[62ch] text-fd-muted-foreground">{lede}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

const SERVERS = [
  { name: "ulo-http-hyper", on: "hyper", note: "the reference server. It owns its sockets, with TLS, h2c and header timeouts set on it" },
  { name: "ulo-http-axum", on: "axum", note: "a tower::Service, mounted with nest_service or fallback_service" },
  { name: "ulo-http-actix", on: "actix-web", note: "an HttpServiceFactory. No WebSocket upgrades on the HTTP port" },
  { name: "ulo-http-poem", on: "poem", note: "a poem::Endpoint, mounted with Route::nest" },
  { name: "ulo-http-rocket", on: "rocket", note: "catch-all routes, one per method" },
  { name: "ulo-http-salvo", on: "salvo", note: "a salvo::Handler, nested or as the catch-all goal" },
];

const TRANSPORTS = [
  {
    name: "HTTP",
    detail: "Controllers, extractors and SSE. Unscoped middleware runs before routing and sees requests no route matches.",
  },
  {
    name: "WebSocket",
    detail: "Gateways with message handlers, rooms and cross-process broadcast, on the HTTP port or a port of their own.",
  },
  {
    name: "RPC",
    detail: "Pattern-matched handlers over TCP, UDP, NATS, Redis, RabbitMQ, MQTT or Kafka.",
  },
  {
    name: "gRPC",
    detail: "Contract-first services from a .proto file, dispatched by path to ordinary controllers.",
  },
  {
    name: "GraphQL",
    detail: "async-graphql or juniper, over HTTP, with subscriptions over a WebSocket gateway.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 pb-24">
      <header className="sticky top-0 z-10 -mx-6 flex items-center justify-between bg-fd-background/80 px-6 py-4 backdrop-blur">
        {/* The hero below is the logo; the header only needs the mark. */}
        <Mark title="ulo" className="h-6 w-6 text-fd-foreground" />
        <nav className="flex items-center gap-5 text-sm text-fd-muted-foreground">
          <Link className="transition-colors hover:text-fd-foreground" href="/docs">
            Docs
          </Link>
          <Link
            className="transition-colors hover:text-fd-foreground"
            href="/docs/coming-from-nestjs"
          >
            From NestJS
          </Link>
          <a
            className="transition-colors hover:text-fd-foreground"
            href="https://github.com/ulo-rs/ulo"
          >
            GitHub
          </a>
        </nav>
      </header>

      <section className="flex flex-col gap-7 pb-14 pt-10">
        <div className="flex flex-col gap-4">
          <LogoRevealHero className="w-full max-w-[360px] text-fd-foreground" />
          <p className="font-mono text-xs leading-relaxed tracking-wide text-fd-muted-foreground">
            ụlọ (<span className="font-ipa">/ʊ́lɔ̀/</span>, oo-law) is Igbo for house.
          </p>
        </div>
        <h1 className="max-w-[18ch] text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
          Structure for Rust services.
        </h1>
        <p className="max-w-[58ch] text-lg leading-relaxed text-fd-muted-foreground">
          Ulo organises an application into modules, controllers and injectable
          services. Every call, on every transport, passes the same guards,
          interceptors and error handlers. The HTTP server is a crate chosen in{" "}
          <code className="font-mono text-base">main</code>.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/docs/getting-started/quick-start"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            Get started
          </Link>
          <Link
            href="/docs/coming-from-nestjs"
            className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-fd-accent"
          >
            Coming from NestJS
          </Link>
          <code className="rounded-lg border bg-fd-card px-3 py-2 font-mono text-sm text-fd-muted-foreground">
            {'ulo = "=0.1.0-alpha.5"'}
          </code>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <Code code={DECLARE} label="src/notes.rs" />
        <Code code={SERVE} label="src/main.rs" />
      </div>

      <Section
        eyebrow="Servers"
        title="A server crate, or the framework you already run."
        lede="ulo-http-hyper owns its sockets. The five embedding crates mount the application inside a host framework, which keeps its own routes and middleware. Controllers move between the two without change, and one conformance suite tests every crate against hyper's behaviour."
      >
        <ul className="flex flex-col divide-y rounded-xl border">
          {SERVERS.map((a) => (
            <li
              key={a.name}
              className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-4 py-3"
            >
              <span className="font-mono text-sm text-brand">{a.name}</span>
              <span className="text-sm text-fd-muted-foreground">
                on {a.on}: {a.note}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        eyebrow="Transports"
        title="The same chain, wherever the request came from."
        lede="Guards, interceptors and error handlers are generic over the transport. One enhancer type can implement its trait for several transports and run on each."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {TRANSPORTS.map((t) => (
            <div key={t.name} className="rounded-xl border bg-fd-card p-4">
              <h3 className="font-medium">{t.name}</h3>
              <p className="mt-1 text-sm text-fd-muted-foreground">{t.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Integrations"
        title="Configuration, data, health and tooling."
        lede="Each is its own crate and registers as a module. An application compiles only the integrations it depends on."
      >
        <div className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          {[
            ["Databases", "SeaORM, SQLx, Diesel, MongoDB and Redis, each checked for reachability at startup"],
            ["Configuration", "defaults, files, the environment and explicit values layered into one typed value, checked by wire()"],
            ["Health checks", "liveness, readiness and startup probes over HTTP and gRPC, fed by checks any module contributes"],
            ["Testing", "TestApp with provider overrides, and a clock a test can replace for timeouts and retries"],
            ["CLI", "ulo new, ulo add, ulo generate and a watching ulo dev"],
            ["Lifecycle", "init, bootstrap and shutdown hooks, and a drain window for in-flight executions"],
          ].map(([name, detail]) => (
            <div key={name} className="flex flex-col gap-0.5 border-t pt-3">
              <span className="font-medium">{name}</span>
              <span className="text-fd-muted-foreground">{detail}</span>
            </div>
          ))}
        </div>
      </Section>

      <section className="flex flex-col items-start gap-4 border-t py-14">
        <h2 className="text-2xl font-semibold tracking-tight">
          Quick start
        </h2>
        <p className="max-w-[58ch] text-fd-muted-foreground">
          The quick start goes from an empty directory to a running route, then
          adds a service, typed requests and validation.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/docs/getting-started/quick-start"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            Start
          </Link>
          <Link
            href="/docs"
            className="rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-fd-accent"
          >
            Read the docs
          </Link>
        </div>
      </section>
    </main>
  );
}
