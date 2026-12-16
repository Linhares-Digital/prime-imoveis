import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Café Aurora — café de bairro, torra própria" },
      {
        name: "description",
        content:
          "Café Aurora: grãos torrados em pequenos lotes, bolo quentinho e mesa na calçada. Aberto de terça a domingo.",
      },
      { property: "og:title", content: "Café Aurora" },
      {
        property: "og:description",
        content: "Café de bairro, torra própria, mesa na calçada.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const cardapio = [
  { nome: "Espresso", nota: "grão do Cerrado, torra média", preco: "R$ 7" },
  { nome: "Coado do dia", nota: "prensa francesa, sai a cada hora", preco: "R$ 9" },
  { nome: "Cappuccino", nota: "leite inteiro, sem xarope", preco: "R$ 14" },
  { nome: "Bolo de cenoura", nota: "cobertura de chocolate meio amargo", preco: "R$ 12" },
];

const horarios = [
  { dias: "Terça a sexta", hora: "7h — 18h" },
  { dias: "Sábado e domingo", hora: "8h — 19h" },
  { dias: "Segunda", hora: "fechado, torrando" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-3xl items-baseline justify-between px-6 pt-10">
        <span className="font-display text-2xl font-semibold tracking-tight">Aurora</span>
        <span className="text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground">
          café de bairro
        </span>
      </header>

      <main className="mx-auto max-w-3xl px-6">
        <section className="border-b border-border pb-16 pt-14 sm:pt-20">
          <h1 className="font-display text-5xl leading-[1.04] font-semibold tracking-tight sm:text-7xl">
            Café torrado na esquina, servido devagar.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Torramos em pequenos lotes toda segunda-feira. O resto é simples: água, leite, tempo.
          </p>
          <a
            href="#cardapio"
            className="mt-9 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ver o cardápio
          </a>
        </section>

        <section id="cardapio" className="border-b border-border py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight">No balcão</h2>
          <ul className="mt-8 space-y-5">
            {cardapio.map((item) => (
              <li key={item.nome} className="flex items-baseline gap-4">
                <div className="min-w-0">
                  <p className="text-base font-medium">{item.nome}</p>
                  <p className="text-sm text-muted-foreground">{item.nota}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-2 flex-1 border-b border-dotted border-border"
                />
                <span className="shrink-0 font-display text-base font-semibold">{item.preco}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="quando" className="border-b border-border py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Quando</h2>
          <dl className="mt-8 space-y-3">
            {horarios.map((linha) => (
              <div key={linha.dias} className="flex items-baseline justify-between gap-4">
                <dt className="text-base">{linha.dias}</dt>
                <dd className="text-base text-muted-foreground">{linha.hora}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Onde</h2>
          <p className="mt-4 text-base leading-relaxed">
            Rua das Flores, 120 — Centro
            <br />
            <a
              href="tel:+5511999990000"
              className="text-muted-foreground underline-offset-4 hover:underline"
            >
              (11) 99999-0000
            </a>
          </p>
        </section>
      </main>

      <footer className="mx-auto max-w-3xl px-6 pb-10">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
          Café Aurora — desde 2019
        </p>
      </footer>
    </div>
  );
}
