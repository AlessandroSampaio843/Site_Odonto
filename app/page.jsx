export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#fff7ed_0%,_#fffdf8_35%,_#fff8f1_70%,_#fff3e8_100%)] text-stone-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-amber-200/50 blur-3xl" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-orange-100/70 blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 lg:px-10">
          <header className="flex items-center justify-between gap-4 rounded-full border border-white/70 bg-white/70 px-5 py-3 shadow-[0_10px_40px_rgba(120,80,50,0.08)] backdrop-blur">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-700">Clínica Odontológica</p>
              <h1 className="mt-1 text-lg font-semibold tracking-tight text-stone-950">Dra. Luma Vale</h1>
            </div>

            <div className="hidden items-center gap-4 text-sm text-stone-600 md:flex">
              <a href="#servicos" className="transition hover:text-stone-950">Serviços</a>
              <a href="#diferenciais" className="transition hover:text-stone-950">Diferenciais</a>
              <a href="#contato" className="transition hover:text-stone-950">Contato</a>
            </div>
          </header>

          <div className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/75 px-4 py-2 text-sm font-medium text-amber-800 shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Atendimento com escuta, técnica e cuidado
              </span>

              <h2 className="mt-6 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl lg:text-7xl">
                Sorriso com presença, saúde com elegância.
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-stone-700 sm:text-xl">
                A Dra. Luma Vale conduz cada consulta com escuta ativa, tecnologia atual e uma estética refinada, para transformar o cuidado odontológico em uma experiência leve, segura e personalizada.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Agendar avaliação
                </a>
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white/70 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-400 hover:bg-white"
                >
                  Conhecer tratamentos
                </a>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                  <p className="text-3xl font-semibold tracking-tight text-stone-950">12+</p>
                  <p className="mt-1 text-sm text-stone-600">anos de experiência</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                  <p className="text-3xl font-semibold tracking-tight text-stone-950">360°</p>
                  <p className="mt-1 text-sm text-stone-600">cuidado integrado</p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                  <p className="text-3xl font-semibold tracking-tight text-stone-950">5★</p>
                  <p className="mt-1 text-sm text-stone-600">experiência premium</p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -left-8 top-14 h-24 w-24 rounded-full border border-amber-200/80 bg-white/60 backdrop-blur" />
              <div className="absolute -right-4 top-8 h-16 w-16 rounded-full border border-rose-200/80 bg-white/50 backdrop-blur" />

              <div className="relative rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-[0_25px_70px_rgba(120,80,50,0.18)] backdrop-blur">
                <div className="overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-700">Consulta premium</p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950">Clareza, conforto e confiança</h3>
                    </div>
                    <div className="rounded-2xl bg-white/80 px-3 py-2 text-right shadow-sm">
                      <p className="text-xs uppercase tracking-[0.3em] text-stone-500">Agenda</p>
                      <p className="text-sm font-semibold text-stone-900">Seg a Sex</p>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4 rounded-[1.4rem] border border-white/70 bg-white/75 p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                      <span className="text-sm font-medium text-stone-600">Avaliação completa</span>
                      <span className="text-sm font-semibold text-stone-950">45 min</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                      <span className="text-sm font-medium text-stone-600">Estética dental</span>
                      <span className="text-sm font-semibold text-stone-950">Planejamento</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-stone-600">Reabilitação oral</span>
                      <span className="text-sm font-semibold text-stone-950">Tecnologia digital</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="border-t border-white/70 bg-white/45">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">Serviços</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
              Tratamentos pensados para saúde, estética e previsibilidade.
            </h3>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-700">
              A proposta da clínica é unir diagnóstico detalhado, orientação transparente e execução cuidadosa para que cada etapa faça sentido para o paciente.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Prevenção e check-up",
                text: "Acompanhamento clínico, limpeza e plano preventivo para manter a saúde em dia.",
              },
              {
                title: "Estética dental",
                text: "Resinas, clareamento e refinamento do sorriso com foco em harmonia facial.",
              },
              {
                title: "Reabilitação oral",
                text: "Planejamento completo para recuperar função, conforto e segurança mastigatória.",
              },
              {
                title: "Acolhimento e clareza",
                text: "Escuta, orientação simples e cuidado individual em cada etapa do atendimento.",
              },
            ].map((service) => (
              <article key={service.title} className="rounded-[1.6rem] border border-stone-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(120,80,50,0.12)]">
                <h4 className="text-xl font-semibold tracking-tight text-stone-950">{service.title}</h4>
                <p className="mt-3 text-sm leading-6 text-stone-600">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="diferenciais" className="bg-stone-950 text-stone-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_1fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">Diferenciais</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Um espaço com identidade clara e experiência premium.
            </h3>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-300">
              O atendimento combina tecnologia, curadoria estética e uma comunicação simples para que o paciente entenda o processo e se sinta seguro em cada decisão.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">01</p>
              <h4 className="mt-3 text-lg font-semibold">Tecnologia aplicada com critério</h4>
              <p className="mt-2 text-sm leading-6 text-stone-300">Recursos digitais para diagnóstico e planejamento mais preciso.</p>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">02</p>
              <h4 className="mt-3 text-lg font-semibold">Estética sem exageros</h4>
              <p className="mt-2 text-sm leading-6 text-stone-300">Soluções elegantes que respeitam a identidade de cada rosto.</p>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">03</p>
              <h4 className="mt-3 text-lg font-semibold">Ambiente acolhedor</h4>
              <p className="mt-2 text-sm leading-6 text-stone-300">Atmosfera calma, atendimento gentil e experiência mais leve.</p>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">04</p>
              <h4 className="mt-3 text-lg font-semibold">Plano personalizado</h4>
              <p className="mt-2 text-sm leading-6 text-stone-300">Cada tratamento nasce da necessidade real de cada paciente.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="border-t border-white/70 bg-white/55">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-[1fr_0.9fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">Contato</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
              Agende sua avaliação e receba um plano claro logo no primeiro encontro.
            </h3>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-700">
              Atendimento particular e sob agenda. Estruture sua jornada de cuidado com uma clínica que valoriza precisão, acolhimento e confiança.
            </p>
          </div>

          <div className="rounded-[1.8rem] border border-stone-200 bg-white p-6 shadow-[0_18px_50px_rgba(120,80,50,0.1)]">
            <div className="space-y-4 text-sm text-stone-600">
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <span>WhatsApp</span>
                <span className="font-semibold text-stone-900">(41) 98774-4267</span>
              </div>
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <span>E-mail</span>
                <span className="font-semibold text-stone-900">contato@dralumavale.com</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Endereço</span>
                <span className="font-semibold text-stone-900">Av. Paulista, 1000</span>
              </div>
            </div>

            <a
              href="https://wa.me/5541987744267"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/5541987744267"
        aria-label="Conversar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_rgba(37,211,102,0.35)] transition hover:scale-105 hover:bg-[#1fb85a] sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 3C7.03 3 3 6.86 3 11.62c0 1.67.51 3.22 1.39 4.53L3.5 21l4.97-1.21c1.3.68 2.78 1.05 4.26 1.05 4.97 0 9-3.86 9-8.62S16.97 3 12 3Zm4.66 11.53c-.19.52-.97 1.02-1.47 1.09-.39.06-.9.09-1.47-.09-.35-.11-.8-.25-1.37-.51-2.38-1.07-3.93-3.55-4.05-3.71-.12-.17-.97-1.33-.97-2.54 0-1.21.62-1.8.84-2.05.22-.24.48-.31.64-.31.16 0 .31 0 .46.01.15.01.35-.06.55.42.19.47.66 1.62.92 1.74.08.14.13.25.02.45-.11.2-.17.32-.31.49-.13.17-.27.36-.38.48-.14.14-.28.3-.44.44-.16.16-.13.34-.02.56.11.22.48.79 1.02 1.28.7.63 1.29.84 1.52.96.22.11.35.09.47-.05.13-.13.54-.62.68-.84.14-.22.28-.18.47-.11.19.08 1.22.57 1.43.67.21.11.35.16.4.25.05.08.05.49-.14 1.01Z"
          />
        </svg>
      </a>
    </main>
  );
}