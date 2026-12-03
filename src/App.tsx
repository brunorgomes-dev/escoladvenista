import { FormEvent, useEffect, useState } from "react";
import TurnstileWidget from "./TurnstileWidget";

const levels = [
  {
    age: "6 meses — 3 anos",
    title: "Creche",
    text: "Cuidado atento, afeto e estímulos adequados para cada descoberta nos primeiros anos de vida.",
    color: "bg-[#e7f5fb] text-[#0877a8]",
    image: "/assets/banner_escolaadventista1.png",
    imagePosition: "50% 22%",
  },
  {
    age: "4 — 6 anos",
    title: "Pré-escolar",
    text: "Experiências lúdicas que desenvolvem autonomia, linguagem, criatividade e convivência.",
    color: "bg-[#fff5d6] text-[#916c00]",
    image: "/assets/banner_escolaadventista4.png",
    imagePosition: "50% 18%",
  },
  {
    age: "1º — 4º ano",
    title: "Ensino Básico",
    text: "Aprendizagem sólida, pensamento crítico e valores para crianças dos 6 aos 10 anos.",
    color: "bg-[#e9f5ec] text-[#26763a]",
    image: "/assets/banner_escolaadventista2.png",
    imagePosition: "50% 18%",
  },
];

const banners = [
  { src: "/assets/banner_escolaadventista1.png", mobileSrc: "/assets/banner_escolaadventista_mobile1.png", alt: "Aluno de uniforme na campanha dos 72 anos da Educação Adventista: Valores pra Vida" },
  { src: "/assets/banner_escolaadventista2.png", mobileSrc: "/assets/banner_escolaadventista_mobile2.png", alt: "Aluna de uniforme na campanha dos 72 anos da Educação Adventista: Valores pra Vida" },
  { src: "/assets/banner_escolaadventista3.png", mobileSrc: "/assets/banner_escolaadventista_mobile3.png", alt: "Aluno de uniforme na campanha dos 72 anos da Educação Adventista: Valores pra Vida" },
  { src: "/assets/banner_escolaadventista4.png", mobileSrc: "/assets/banner_escolaadventista_mobile4.png", alt: "Aluna de uniforme na campanha dos 72 anos da Educação Adventista: Valores pra Vida" },
];

const activities = [
  ["Família presente", "Encontros trimestrais com pais e encarregados de educação."],
  ["Capelania", "Momentos semanais de reflexão e formação espiritual com os alunos."],
  ["Aprender fora da sala", "Visitas de estudo, intercâmbios e contacto com instituições."],
  ["Datas que inspiram", "Semanas especiais e programas de Natal, família e alimentação."],
];

const articles = [
  {
    slug: "dicas-para-escolher-a-escola-dos-seus-filhos",
    category: "Família & educação",
    readTime: "5 minutos",
    title: "Dicas para escolher a escola dos seus filhos",
    summary:
      "Saiba o que observar para fazer uma escolha consciente, alinhada às necessidades do seu filho e aos valores da sua família.",
    image: "/assets/blog-escolher-escola.png",
    imageAlt: "Professora e alunos durante uma aula na Escola Adventista do Mindelo",
    introduction: [
      "Depois de casa, a escola é o ambiente mais presente na rotina de uma criança. A sua importância vai muito além da transmissão de conhecimentos: ela participa na formação do caráter, das relações e da maneira como cada aluno compreende o mundo.",
      "Por isso, antes de escolher, faça uma lista do que a sua família considera indispensável. Visite as instituições, converse com a equipa e observe como cada proposta responde às necessidades reais do seu filho.",
    ],
    sections: [
      {
        title: "1. Estrutura física",
        text: "Conheça os espaços, verifique a segurança e perceba se o ambiente acolhe bem a faixa etária da criança. Uma visita presencial ajuda a compreender como os alunos circulam, brincam e aprendem durante o dia.",
      },
      {
        title: "2. Método pedagógico",
        text: "Pergunte sobre conteúdos, idiomas, atividades extracurriculares e sobre a forma como a escola respeita diferentes ritmos de aprendizagem. A proposta deve estimular o aluno sem deixar de acolher as suas necessidades.",
      },
      {
        title: "3. Equipa qualificada",
        text: "Conheça os profissionais que acompanharão o seu filho e a experiência pedagógica que sustenta o trabalho diário. Uma boa proposta ganha vida através de educadores preparados e atentos.",
      },
      {
        title: "4. Valores",
        text: "Procure uma escola que dialogue com os princípios da família e forme o aluno de maneira integral. Em Cabo Verde, considere também a proximidade, os horários e a relação da escola com a comunidade.",
      },
    ],
    conclusion:
      "A educação recebida hoje ajuda a determinar as possibilidades de amanhã. Por isso, esta decisão merece tempo, diálogo e atenção. Visite a escola, faça perguntas e observe se o ambiente transmite confiança à sua família.",
  },
  {
    slug: "educacao-integral-corpo-mente-e-espirito",
    category: "Proposta educacional",
    readTime: "4 minutos",
    title: "Educação integral: corpo, mente e espírito",
    summary:
      "Entenda como a filosofia Adventista procura desenvolver cada criança de forma equilibrada e com propósito.",
    image: "/assets/blog-educacao-integral.png",
    imageAlt: "Dois alunos com o uniforme azul da Educação Adventista",
    introduction: [
      "Educar é olhar para a criança por inteiro. A aprendizagem académica é essencial, mas torna-se ainda mais significativa quando caminha ao lado do cuidado com a saúde, das relações, dos valores e da espiritualidade.",
      "Na Educação Adventista, esta visão integral orienta experiências que ajudam cada aluno a conhecer, refletir, agir e conviver de maneira responsável.",
    ],
    sections: [
      {
        title: "Aprender com significado",
        text: "Os conteúdos são relacionados com situações da vida, incentivando curiosidade, pensamento crítico e autonomia. O aluno não é apenas recetor: participa ativamente da construção do conhecimento.",
      },
      {
        title: "Cuidar do corpo e das emoções",
        text: "Hábitos saudáveis, movimento, respeito ao ritmo infantil e relações seguras fazem parte do processo educativo. Um ambiente acolhedor dá à criança confiança para explorar e aprender.",
      },
      {
        title: "Valores que orientam escolhas",
        text: "Princípios bíblico-cristãos como respeito, serviço, honestidade e compaixão são vividos no quotidiano escolar e complementam a formação iniciada em família.",
      },
    ],
    conclusion:
      "Esta é a essência do lema “Educar para a Eternidade”: preparar crianças capazes de aprender continuamente, cuidar de si e dos outros e contribuir de forma positiva para a comunidade.",
  },
  {
    slug: "familia-e-escola-uma-parceria-que-transforma",
    category: "Comunidade escolar",
    readTime: "4 minutos",
    title: "Família e escola: uma parceria que transforma",
    summary:
      "A proximidade entre educadores e encarregados de educação fortalece a aprendizagem e o desenvolvimento infantil.",
    image: "/assets/blog-familia-e-escola.png",
    imageAlt: "Alunos e professora durante uma aula na Escola Adventista do Mindelo",
    introduction: [
      "A criança aprende melhor quando percebe que família e escola caminham na mesma direção. Uma relação próxima cria segurança, facilita a identificação de necessidades e torna cada conquista ainda mais significativa.",
      "Essa parceria é construída com escuta, respeito e comunicação frequente — não apenas quando surge uma dificuldade, mas durante todo o percurso escolar.",
    ],
    sections: [
      {
        title: "Comunicação clara e constante",
        text: "Partilhar informações sobre rotina, aprendizagem e bem-estar ajuda educadores e famílias a compreenderem melhor cada criança e a oferecerem respostas coerentes.",
      },
      {
        title: "Participação que aproxima",
        text: "Reuniões trimestrais, atividades especiais, visitas e momentos de convivência permitem que os encarregados conheçam o trabalho da escola e façam parte da experiência educativa.",
      },
      {
        title: "Responsabilidades partilhadas",
        text: "A escola orienta e acompanha o desenvolvimento pedagógico; a família reforça hábitos, valores e incentivo em casa. Quando cada parte assume o seu papel, todos avançam.",
      },
    ],
    conclusion:
      "Mais do que acompanhar resultados, participar da vida escolar é demonstrar à criança que aprender importa. Juntos, família e escola constroem uma base sólida para o presente e o futuro.",
  },
];

const projects = [
  {
    slug: "viver-bem",
    category: "Saúde e bem-estar",
    readTime: "2 minutos",
    title: "Projeto Viver Bem",
    summary: "Uma iniciativa da Educação Adventista que incentiva hábitos saudáveis, boas relações e o cuidado com a pessoa por inteiro.",
    image: "/assets/projeto-viver-bem.png",
    imageAlt: "Arte do PMDE com o texto Viver bem é sobre um fundo laranja e amarelo",
    introduction: [
      "O Projeto Viver Bem leva às turmas da Rede Adventista temas que ajudam os alunos a cuidar de si e dos outros. A proposta parte de uma visão cristã da educação e adapta as conversas às diferentes idades.",
      "A cada semestre, a rede trabalha assuntos ligados à saúde, à cidadania, à autoestima, à solidariedade e aos relacionamentos. A ideia é ligar o que se aprende na escola às escolhas do dia a dia.",
    ],
    sections: [
      {
        title: "Saúde e autoestima",
        text: "Conversar sobre bem-estar ajuda os alunos a reconhecer necessidades do corpo e das emoções e a desenvolver hábitos de cuidado no quotidiano.",
      },
      {
        title: "Convivência e cidadania",
        text: "O projeto incentiva a empatia, o respeito nas relações e a responsabilidade pelas escolhas que afetam a turma, a família e a comunidade.",
      },
      {
        title: "Formação integral",
        text: "A aprendizagem académica caminha junto com a formação do caráter. A proposta aproxima conhecimento, fé e cuidado com o próximo.",
      },
    ],
    conclusion: "Que hábito de cuidado podemos praticar esta semana em casa ou na escola?",
  },
  {
    slug: "quebrando-o-silencio",
    category: "Proteção e comunidade",
    readTime: "2 minutos",
    title: "Quebrando o Silêncio",
    summary: "Uma campanha da Igreja Adventista do Sétimo Dia para prevenir o abuso e a violência doméstica e incentivar a procura de apoio.",
    image: "/assets/projeto-quebrando-o-silencio.webp",
    imageAlt: "Mulher idosa sentada no sofá segurando um porta-retrato",
    introduction: [
      "Quebrando o Silêncio é uma iniciativa educativa da Igreja Adventista do Sétimo Dia. Desenvolvida na América do Sul desde 2002, faz parte do movimento global End it Now.",
      "A campanha acontece ao longo do ano, com um marco anual em agosto. Inclui palestras, encontros e materiais para diferentes idades, com informação sobre prevenção e formas de procurar apoio.",
    ],
    sections: [
      {
        title: "Reconhecer sinais de violência",
        text: "A campanha chama a atenção para o abuso e para a vulnerabilidade de grupos como crianças, mulheres, pessoas idosas e pessoas com deficiência. Conversar sobre o tema ajuda a reconhecer situações que precisam de atenção.",
      },
      {
        title: "Orientar famílias e educadores",
        text: "Os materiais ajudam famílias e escolas a falar sobre direitos, oferecer escuta e orientar quem sofre violência a procurar os serviços de apoio e as autoridades competentes.",
      },
      {
        title: "Fortalecer relações de respeito",
        text: "A iniciativa incentiva relações familiares baseadas no amor, na responsabilidade e no respeito. A edição de 2026 dá atenção à violência contra pessoas idosas.",
      },
    ],
    conclusion: "Quem partilha uma situação de abuso precisa ser ouvido com respeito e apoiado para procurar ajuda.",
  },
];

const postSections = [
  { basePath: "/noticias", homeAnchor: "#blog", backLabel: "Voltar às notícias", posts: articles },
  { basePath: "/projetos", homeAnchor: "#projetos-da-rede", backLabel: "Voltar aos projetos", posts: projects },
];

function findPost(path: string) {
  for (const section of postSections) {
    const article = section.posts.find((post) => `${section.basePath}/${post.slug}` === path);
    if (article) return { article, section };
  }
}

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "arrow"
    | "book"
    | "calendar"
    | "check"
    | "clock"
    | "heart"
    | "location"
    | "mail"
    | "menu"
    | "phone"
    | "spark"
    | "x";
  className?: string;
}) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      </>
    ),
    calendar: (
      <>
        <path d="M6 2v4M18 2v4M3 9h18" />
        <rect x="3" y="4" width="18" height="18" rx="2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9Z" />
    ),
    spark: (
      <>
        <path d="m12 3-1.4 4.1L6.5 8.5l4.1 1.4L12 14l1.4-4.1 4.1-1.4-4.1-1.4L12 3Z" />
        <path d="m19 15-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15Z" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
  };
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 450);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <button
      type="button"
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0 })}
      inert={!visible}
      className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-[#15324b] text-[#e6c141] shadow-lg transition-[opacity,translate,background-color,color] duration-200 ease-out hover:bg-[#e6c141] hover:text-[#15324b] motion-reduce:translate-y-0 motion-reduce:transition-none sm:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <Icon name="arrow" className="h-5 w-5 -rotate-90" />
    </button>
  );
}


function PostGrid({
  section: { posts, basePath },
  onNavigate,
}: {
  section: (typeof postSections)[number];
  onNavigate: (path: string) => void;
}) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((article) => {
        const path = `${basePath}/${article.slug}`;
        return (
          <article
            key={article.slug}
            className="group flex overflow-hidden rounded-[26px] border border-[#dce3e7] bg-[#f7f8fa] transition hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(21,50,75,.12)]"
          >
            <a
              href={path}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(path);
              }}
              className="flex w-full flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0877a8] shadow-sm">
                  {article.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="text-[11px] font-bold text-[#82909a]">
                  Leitura de {article.readTime}
                </span>
                <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-[-.02em]">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#667782]">{article.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-[#dce3e7] pt-5 text-sm font-extrabold text-[#0877a8]">
                  Ler artigo{" "}
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition group-hover:translate-x-1"
                  />
                </span>
              </div>
            </a>
          </article>
        );
      })}
    </div>
  );
}

function ArticlePage({
  article,
  section,
  onNavigateHome,
}: {
  article: (typeof articles)[number];
  section: (typeof postSections)[number];
  onNavigateHome: (hash?: string) => void;
}) {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#15324b]">
      <header className="bg-[#15324b] text-white">
        <div className="mx-auto flex h-24 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome();
            }}
          >
            <img
              src="/assets/logo-ea-branco.svg"
              alt="Educação Adventista"
              className="h-11 w-auto"
            />
          </a>
          <a
            href={`/${section.homeAnchor}`}
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome(section.homeAnchor);
            }}
            className="inline-flex items-center gap-2 text-sm font-bold text-white/80 hover:text-[#e6c141]"
          >
            <Icon name="arrow" className="h-4 w-4 rotate-180" /> {section.backLabel}
          </a>
        </div>
      </header>

      <main>
        <section className="bg-[#15324b] pb-36 pt-14 text-white sm:pt-20">
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <span className="text-xs font-extrabold uppercase tracking-[.18em] text-[#e6c141]">
              {article.category}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-.045em] sm:text-6xl">
              {article.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70">
              {article.summary}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-white/50">
              <Icon name="clock" className="h-4 w-4" /> Leitura de {article.readTime}
            </span>
          </div>
        </section>

        <article className="mx-auto -mt-24 max-w-[1040px] px-5 pb-24 sm:px-8">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="aspect-[16/8.5] w-full rounded-[30px] object-cover shadow-[0_22px_70px_rgba(21,50,75,.18)]"
          />
          <div className="mx-auto max-w-3xl py-12 text-[16px] leading-8 text-[#5d6f7b] sm:py-16">
            {article.introduction.map((paragraph) => (
              <p key={paragraph} className="mb-5">
                {paragraph}
              </p>
            ))}
            <div className="my-10 space-y-8">
              {article.sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-xl font-extrabold text-[#15324b]">{section.title}</h2>
                  <p className="mt-2">{section.text}</p>
                </section>
              ))}
            </div>
            <div className="rounded-[24px] bg-[#fff6d7] p-7 text-[#705900] sm:p-9">
              <h2 className="font-extrabold">Para refletir</h2>
              <p className="mt-2 text-[15px] leading-7">{article.conclusion}</p>
            </div>
            <a
              href="/#matricula"
              onClick={(event) => {
                event.preventDefault();
                onNavigateHome("#matricula");
              }}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#0877a8] px-7 py-4 text-sm font-extrabold text-white hover:bg-[#15324b]"
            >
              Conhecer a nossa escola <Icon name="arrow" />
            </a>
          </div>
        </article>
      </main>

      <footer className="bg-[#0d273d] px-5 py-8 text-center text-xs text-white/50">
        © 2026 Escola Adventista de São Vicente · Educar para a Eternidade
      </footer>
      <BackToTop />
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [captchaAttempt, setCaptchaAttempt] = useState(0);
  const [checking, setChecking] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const article = findPost(currentPath)?.article;
    document.title = article
      ? `${article.title} | Escola Adventista de São Vicente`
      : "Escola Adventista de São Vicente | Educar para a Eternidade";
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % banners.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  async function submitInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (checking) return;
    if (!captchaToken) {
      setCaptchaError("Aguarde a verificação de segurança ou conclua o desafio apresentado.");
      return;
    }

    const data = new FormData(event.currentTarget);
    setChecking(true);
    setCaptchaError("");
    setCaptchaToken("");

    try {
      const response = await fetch("/api/verify-turnstile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: captchaToken }),
      });
      if (!response.ok || (await response.json()).valid !== true) {
        throw new Error("Verificação recusada");
      }
    } catch {
      setCaptchaError("Não foi possível confirmar a verificação. Tente novamente.");
      setCaptchaAttempt((attempt) => attempt + 1);
      return;
    } finally {
      setChecking(false);
    }
    const subject = encodeURIComponent("Interesse em matrícula 2026");
    const body = encodeURIComponent(
      `Nome do responsável: ${data.get("responsavel")}\nTelefone: ${data.get("telefone")}\nE-mail: ${data.get("email")}\nNome da criança: ${data.get("crianca")}\nNível de interesse: ${data.get("nivel")}`,
    );
    setSent(true);
    window.location.href = `mailto:escolaadventista.sv@gmail.com?subject=${subject}&body=${body}`;
  }

  const closeMenu = () => setMenuOpen(false);

  function navigateHome(hash?: string) {
    window.history.pushState({}, "", hash ? `/${hash}` : "/");
    setCurrentPath("/");
    window.requestAnimationFrame(() => {
      if (hash) document.querySelector(hash)?.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function navigateToArticle(path: string) {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const selectedPost = findPost(currentPath);
  if (selectedPost) {
    return <ArticlePage {...selectedPost} onNavigateHome={navigateHome} />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f8fa] text-[#15324b]">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="bg-[#0d273d]/85 text-white backdrop-blur-md">
          <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3 text-[12px] sm:px-8">
            <span className="hidden items-center gap-2 sm:flex">
              <Icon name="location" className="h-4 w-4 text-[#e6c141]" /> Praça Nova, Mindelo — São
              Vicente
            </span>
            <span className="font-semibold tracking-wide">Educar para a Eternidade</span>
            <a
              className="flex items-center gap-2 transition hover:text-[#e6c141]"
              href="tel:+2382324548"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="phone" className="h-4 w-4" /> 232 45 48
            </a>
          </div>
        </div>
        <nav className="border-b border-white/15 bg-[#15324b]/95 text-white backdrop-blur-md">
          <div className="mx-auto flex h-[82px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
            <a href="#inicio" className="flex items-center gap-3" aria-label="Ir para o início">
              <img
                src="/assets/logo-ea-branco.svg"
                alt="Educação Adventista"
                className="h-11 w-auto"
              />
              <span className="hidden border-l border-white/25 pl-3 text-[11px] font-bold uppercase leading-tight tracking-[.12em] sm:block">
                Pr. Francisco Cordas
                <br />
                <b className="text-[#e6c141]">Jardim Nosso Amiguinho</b>
              </span>
            </a>
            <div className="hidden items-center gap-8 text-[13px] font-bold lg:flex">
              <a href="#sobre">A escola</a>
              <a href="#ensino">Ensino</a>
              <a href="#experiencias">Experiências</a>
              <a href="#contactos">Contactos</a>
              <a
                href="#matricula"
                className="rounded-full bg-[#e6c141] px-6 py-3 text-[#15324b] transition hover:bg-white"
              >
                Matrícula 2026
              </a>
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 lg:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "x" : "menu"} />
            </button>
          </div>
          {menuOpen && (
            <div className="border-t border-white/10 bg-[#15324b] px-6 py-6 lg:hidden">
              <div className="flex flex-col gap-5 text-base font-semibold">
                <a onClick={closeMenu} href="#sobre">
                  A escola
                </a>
                <a onClick={closeMenu} href="#ensino">
                  Ensino
                </a>
                <a onClick={closeMenu} href="#experiencias">
                  Experiências
                </a>
                <a onClick={closeMenu} href="#contactos">
                  Contactos
                </a>
                <a
                  onClick={closeMenu}
                  href="#matricula"
                  className="rounded-full bg-[#e6c141] px-5 py-3 text-center text-[#15324b]"
                >
                  Matrícula 2026
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      <main>
        <section id="inicio" className="relative overflow-hidden bg-[#f7a91b] pt-[118px]">
          <div
            className="relative h-[calc(100svh-118px)] w-full sm:h-auto sm:aspect-[1672/941]"
            aria-roledescription="carrossel"
            aria-label="Campanha Educação Adventista"
          >
            {banners.map((banner, index) => (
              <picture key={banner.src}>
                <source media="(width < 40rem)" srcSet={banner.mobileSrc} />
                <img
                  src={banner.src}
                  alt={banner.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    currentSlide === index ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                  aria-hidden={currentSlide !== index}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </picture>
            ))}
            <button
              type="button"
              onClick={() => setCurrentSlide((currentSlide - 1 + banners.length) % banners.length)}
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-[#15324b]/60 text-white shadow-lg backdrop-blur transition hover:bg-[#15324b] sm:left-7 sm:h-12 sm:w-12"
              aria-label="Banner anterior"
            >
              <Icon name="arrow" className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentSlide((currentSlide + 1) % banners.length)}
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-[#15324b]/60 text-white shadow-lg backdrop-blur transition hover:bg-[#15324b] sm:right-7 sm:h-12 sm:w-12"
              aria-label="Próximo banner"
            >
              <Icon name="arrow" className="h-5 w-5" />
            </button>
          </div>
        </section>

        <section className="relative z-10 mx-auto mt-9 max-w-[1240px] px-5 sm:-mt-7 sm:px-8">
          <div className="grid overflow-hidden rounded-[24px] bg-white shadow-[0_22px_70px_rgba(21,50,75,.16)] md:grid-cols-3">
            {[
              ["2", "unidades em Cabo Verde"],
              ["10.322", "Instituições no Mundo"],
              ["2.330.305", "Alunos pelo Mundo"],
            ].map(([number, label], i) => (
              <div
                key={label}
                className={`grid grid-cols-[7.75rem_minmax(0,1fr)] items-center gap-x-3 px-4 py-3 sm:flex sm:gap-4 sm:px-7 sm:py-6 ${i ? "border-t border-[#e6e9ec] md:border-l md:border-t-0" : ""}`}
              >
                <strong className="text-right text-2xl font-extrabold tabular-nums text-[#0877a8] sm:text-left sm:text-3xl sm:normal-nums">
                  {number}
                </strong>
                <span className="text-xs font-semibold leading-5 text-[#5f7180] sm:max-w-32">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          id="sobre"
          className="mx-auto grid max-w-[1240px] gap-14 px-5 pb-28 pt-9 sm:px-8 sm:pt-28 lg:grid-cols-[.92fr_1.08fr] lg:items-center"
        >
          <div className="relative">
            <div className="overflow-hidden rounded-[32px]">
              <img
                src="/assets/nossa-historia-escola-adventista.png"
                alt="Alunos de uniforme azul durante uma aula na Escola Adventista do Mindelo"
                className="aspect-[4/4.5] w-full object-cover object-[68%_center] lg:aspect-[4/4.2]"
              />
            </div>
            <div className="absolute -bottom-7 -right-2 max-w-52 rounded-[24px] bg-[#e6c141] p-6 shadow-xl sm:right-[-24px]">
              <Icon name="heart" className="mb-4 h-8 w-8" />
              <p className="text-sm font-extrabold leading-5">
                Cuidamos de cada criança como única.
              </p>
            </div>
          </div>
          <div>
            <p className="eyebrow">A nossa história</p>
            <h2 className="section-title">
              Raízes profundas.
              <br />
              Olhos no futuro.
            </h2>
            <p className="mt-7 text-base leading-8 text-[#5b6d7b]">
              A Escola Adventista em São Vicente nasceu em 1954, a partir da visão do Pastor
              Francisco Cordas. Começou numa única sala ao lado da igreja, levando educação e
              esperança às famílias de Mindelo.
            </p>
            <p className="mt-5 text-base leading-8 text-[#5b6d7b]">
              Reaberta em 2016 pela iniciativa de professores, pais e membros da comunidade, vive
              hoje um novo capítulo: seis turmas, cerca de 130 alunos e uma proposta que une
              excelência académica, afeto e princípios cristãos.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#dfe5e9] bg-white p-5">
                <Icon name="spark" className="mb-3 h-6 w-6 text-[#0877a8]" />
                <b className="block text-sm">Formação integral</b>
                <span className="mt-1 block text-xs leading-5 text-[#71808b]">
                  Desenvolvimento físico, mental, social e espiritual.
                </span>
              </div>
              <div className="rounded-2xl border border-[#dfe5e9] bg-white p-5">
                <Icon name="book" className="mb-3 h-6 w-6 text-[#0877a8]" />
                <b className="block text-sm">Educação com propósito</b>
                <span className="mt-1 block text-xs leading-5 text-[#71808b]">
                  Conhecimento aplicado à vida e guiado por valores.
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="ensino" className="bg-[#edf2f5] pb-20 pt-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow">Cada fase importa</p>
              <h2 className="section-title">Um percurso de descobertas.</h2>
              <p className="mt-5 text-[#60717e]">
                Acompanhamento próximo e experiências adequadas a cada etapa do desenvolvimento.
              </p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {levels.map((level) => (
                <article
                  key={level.title}
                  className="group rounded-[28px] bg-white p-7 shadow-[0_8px_30px_rgba(21,50,75,.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(21,50,75,.11)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-4 py-2 text-xs font-extrabold ${level.color}`}
                    >
                      {level.age}
                    </span>
                    <img
                      src={level.image}
                      alt={`Aluno representando ${level.title}`}
                      className="h-16 w-16 rounded-full border-4 border-white object-cover shadow-[0_8px_24px_rgba(21,50,75,.16)]"
                      style={{ objectPosition: level.imagePosition }}
                    />
                  </div>
                  <h3 className="mt-6 text-2xl font-extrabold">{level.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#6d7c87]">{level.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="relative z-10 -mt-10 bg-[linear-gradient(to_bottom,transparent_2.5rem,white_2.5rem)]">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-5 rounded-[24px] bg-[#15324b] p-5 text-white shadow-[0_22px_70px_rgba(21,50,75,.18)] sm:flex-row sm:items-center sm:p-9">
              <div className="flex items-center gap-4 sm:items-start">
                <div className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 sm:size-11">
                  <Icon name="clock" />
                </div>
                <div className="min-w-0">
                  <b className="block text-lg leading-tight sm:leading-normal">
                    Horários pensados para as famílias
                  </b>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
                    <span className="text-white/70">Horário regular: das 08h às 16h</span>
                    <span className="rounded-full bg-[#e6c141]/15 px-3 py-1 font-bold text-[#f4d76d]">
                      Extensão disponível até às 18h
                    </span>
                  </div>
                </div>
              </div>
              <a href="#contactos" className="hidden shrink-0 text-sm font-bold text-[#e6c141] sm:block">
                Falar com a secretaria →
              </a>
            </div>
            <a
              href="#contactos"
              className="relative mt-3 ml-5 inline-flex min-h-11 items-center text-sm font-bold text-[#0877a8] hover:underline sm:hidden"
            >
              Falar com a secretaria →
            </a>
          </div>
        </div>

        <section className="relative overflow-hidden bg-white pb-28 pt-32">
          <div
            className="absolute -right-32 top-8 h-80 w-80 rounded-full bg-[#0877a8]/5"
            aria-hidden="true"
          />
          <div
            className="absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-[#e6c141]/10"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">A essência da nossa educação</p>
              <h2 className="section-title mx-auto">Conhecimento, caráter e propósito.</h2>
              <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#62737f]">
                Educamos cada criança por inteiro, unindo aprendizagem, cuidado e fé para que cresça
                preparada para fazer a diferença.
              </p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {[
                {
                  label: "Missão",
                  icon: "heart" as const,
                  text: "Promover uma educação integral, fundamentada em princípios cristãos, que desenvolva de forma equilibrada as dimensões intelectual, física, social e espiritual de cada aluno.",
                  accent: "bg-[#e7f5fb] text-[#0877a8]",
                },
                {
                  label: "Visão",
                  icon: "spark" as const,
                  text: "Formar pessoas preparadas para transformar positivamente a sociedade, aliando conhecimento, caráter, responsabilidade e um claro sentido de propósito.",
                  accent: "bg-[#fff5d6] text-[#916c00]",
                },
                {
                  label: "Princípios",
                  icon: "book" as const,
                  text: "Vivemos o amor, o respeito, a excelência, a responsabilidade, a solidariedade, a fé e o serviço ao próximo em cada experiência de aprendizagem.",
                  accent: "bg-[#e9f5ec] text-[#26763a]",
                },
              ].map((item) => (
                <article
                  key={item.label}
                  className="rounded-[28px] border border-[#e1e7ea] bg-[#f9fafb] p-7 sm:p-8"
                >
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl ${item.accent}`}>
                    <Icon name={item.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold">{item.label}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#657681]">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experiencias" className="mx-auto max-w-[1240px] px-5 pb-28 pt-24 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="eyebrow">Muito além da sala</p>
              <h2 className="section-title">Vivências que ficam na memória.</h2>
              <p className="mt-6 leading-8 text-[#62737f]">
                A escola é um espaço vivo, onde aprender também significa conviver, servir, criar e
                explorar o mundo.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[28px] bg-[#dfe5e8] sm:grid-cols-2">
              {activities.map(([title, text], i) => (
                <div key={title} className="bg-white p-7 sm:p-8">
                  <span className="mb-6 grid h-10 w-10 place-items-center rounded-full bg-[#edf6fa] text-sm font-extrabold text-[#0877a8]">
                    {i + 1}
                  </span>
                  <h3 className="font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#74828c]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="matricula" className="relative overflow-hidden bg-[#0877a8] py-24 text-white">
          <img
            src="/assets/escola-adventista-francisco-cordas.jpeg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.08]"
          />
          <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-extrabold uppercase tracking-[.2em] text-[#e6c141]">
                Matrículas 2026
              </p>
              <h2 className="text-4xl font-extrabold leading-tight tracking-[-.035em] sm:text-5xl">
                O próximo capítulo começa aqui.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-white/75">
                Conte-nos um pouco sobre a sua família. A nossa equipa entrará em contacto para
                apresentar a escola e orientar cada passo.
              </p>
              <ol className="mt-9 space-y-4 text-sm">
                {[
                  "Registe o seu interesse",
                  "Agende uma visita à escola",
                  "Receba apoio na inscrição",
                ].map((step, i) => (
                  <li key={step} className="flex items-center gap-4">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-xs font-extrabold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <form
              onSubmit={submitInterest}
              className="rounded-[28px] bg-white p-6 text-[#15324b] shadow-2xl sm:p-9"
            >
              {sent ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-[#e5f4e9] text-[#26763a]">
                    <Icon name="check" className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-2xl font-extrabold">Pedido preparado!</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-[#6b7b86]">
                    Abrimos o seu programa de e-mail com os dados preenchidos. Basta rever e enviar
                    para concluir. Se não abriu, escreva para{" "}
                    <a
                      className="font-bold text-[#0877a8]"
                      href="mailto:escolaadventista.sv@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      escolaadventista.sv@gmail.com
                    </a>{" "}
                    ou ligue 232 45 48.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCaptchaError("");
                      setSent(false);
                    }}
                    className="mt-7 text-sm font-bold text-[#0877a8]"
                  >
                    Fazer novo registo
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-7">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#0877a8]">
                      Pré-inscrição
                    </span>
                    <h3 className="mt-2 text-2xl font-extrabold">Vamos conhecer-nos?</h3>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="field sm:col-span-2">
                      Nome do responsável
                      <input required name="responsavel" placeholder="O seu nome completo" />
                    </label>
                    <label className="field">
                      Telefone
                      <input required name="telefone" type="tel" placeholder="+238" />
                    </label>
                    <label className="field">
                      E-mail
                      <input required name="email" type="email" placeholder="nome@email.com" />
                    </label>
                    <label className="field">
                      Nome da criança
                      <input required name="crianca" placeholder="Nome completo" />
                    </label>
                    <label className="field">
                      Nível de interesse
                      <select required name="nivel" defaultValue="">
                        <option value="" disabled>
                          Selecionar
                        </option>
                        <option>Creche</option>
                        <option>Pré-escolar</option>
                        <option>Ensino Básico</option>
                      </select>
                    </label>
                  </div>
                  <TurnstileWidget
                    key={captchaAttempt}
                    onToken={setCaptchaToken}
                    onError={setCaptchaError}
                  />
                  {captchaError && (
                    <p role="alert" className="mt-3 text-sm text-red-700">
                      {captchaError}
                    </p>
                  )}
                  <button disabled={checking} className="mt-4 disabled:opacity-60 flex w-full items-center justify-center gap-3 rounded-full bg-[#e6c141] px-6 py-4 text-sm font-extrabold transition hover:bg-[#15324b] hover:text-white">
                    {checking ? "A verificar…" : "Enviar o meu interesse"} <Icon name="arrow" />
                  </button>
                  <p className="mt-4 text-center text-[11px] text-[#82909a]">
                    Os seus dados serão utilizados apenas para contacto sobre a matrícula.
                  </p>
                </>
              )}
            </form>
          </div>
        </section>

        <section id="blog" className="bg-white py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Fique ligado!</p>
                <h2 className="section-title">Conteúdos para a família.</h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-[#6b7b86]">
                Orientações práticas para acompanhar cada etapa da vida escolar com mais segurança e
                proximidade.
              </p>
            </div>

            <PostGrid section={postSections[0]} onNavigate={navigateToArticle} />
          </div>
        </section>

        <section id="contactos" className="bg-[#f7f8fa] py-24">
          <div className="mx-auto grid max-w-[1240px] items-stretch gap-8 px-5 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
            <div className="h-full overflow-hidden rounded-[30px] bg-[#15324b] p-8 text-white sm:p-12">
              <p className="eyebrow text-[#e6c141]">Onde estamos</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">No coração de Mindelo.</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/65">
                Avenida 5 de Julho, Praça Nova
                <br />
                Cidade do Mindelo, São Vicente — Cabo Verde
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Avenida+5+de+Julho+Praça+Nova+Mindelo+Cabo+Verde"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#15324b]"
              >
                <Icon name="location" /> Ver no mapa
              </a>
              <div className="mt-12 grid gap-3 text-sm sm:grid-cols-2">
                <a
                  href="tel:+2382324548"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-white/8 p-5 transition hover:bg-white/14"
                >
                  <Icon name="phone" className="mb-3 h-5 w-5 text-[#e6c141]" />
                  <b className="block">Telefone</b>
                  <span className="mt-1 block text-white/60">232 45 48</span>
                </a>
                <a
                  href="mailto:escolaadventista.sv@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-white/8 p-5 transition hover:bg-white/14"
                >
                  <Icon name="mail" className="mb-3 h-5 w-5 text-[#e6c141]" />
                  <b className="block">E-mail</b>
                  <span className="mt-1 block break-all text-white/60">
                    escolaadventista.sv@gmail.com
                  </span>
                </a>
              </div>
            </div>
            <div className="flex h-full flex-col rounded-[30px] border border-[#dce3e7] bg-white p-8 sm:p-10">
              <p className="eyebrow">Atendimento</p>
              <h3 className="mt-3 text-2xl font-extrabold">Estamos à sua espera.</h3>
              <div className="mt-8 space-y-7">
                <div className="flex gap-4">
                  <Icon name="clock" className="mt-1 h-5 w-5 shrink-0 text-[#0877a8]" />
                  <div>
                    <b className="text-sm">Ensino Básico</b>
                    <p className="mt-1 text-sm leading-6 text-[#6c7b86]">
                      Manhã: 8h às 12h30
                      <br />
                      Tarde: 13h às 17h30
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Icon name="clock" className="mt-1 h-5 w-5 shrink-0 text-[#0877a8]" />
                  <div>
                    <b className="text-sm">Creche e Pré-escolar</b>
                    <p className="mt-1 text-sm leading-6 text-[#6c7b86]">
                      Período da manhã ou tarde
                      <br />
                      Horário regular: 8h às 16h
                      <br />
                      <span className="font-bold text-[#0877a8]">
                        Extensão disponível até às 18h
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#fff8de] p-5 text-sm leading-6 text-[#705900]">
                  <div className="min-w-0">
                    <b className="block">Prefere conversar?</b>
                    <p className="mt-1">
                      Ligue para a secretaria e agende uma visita.
                    </p>
                  </div>
                  <a
                    href="tel:+2382324548"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e6c141] text-[#15324b] shadow-sm transition hover:bg-[#15324b] hover:text-white"
                    aria-label="Ligar para a secretaria"
                  >
                    <Icon name="phone" className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projetos-da-rede" className="bg-white py-28">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Educação Adventista</p>
                <h2 className="section-title">Projetos da rede.</h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-[#6b7b86]">
                Iniciativas adventistas que promovem o bem-estar e ajudam a prevenir a violência.
              </p>
            </div>
            <PostGrid section={postSections[1]} onNavigate={navigateToArticle} />
          </div>
        </section>

        <section className="bg-white px-5 pb-24 pt-4 sm:px-8 sm:pb-28">
          <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[#0c4168] px-6 py-10 text-white shadow-[0_24px_70px_rgba(21,50,75,.18)] sm:px-10 sm:py-12 lg:px-16">
            <div
              className="absolute inset-0 opacity-30"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 15%, rgba(230,193,65,.8) 0 2px, transparent 3px), radial-gradient(circle at 12% 80%, rgba(255,255,255,.6) 0 1px, transparent 2px)",
                backgroundSize: "54px 54px, 38px 38px",
              }}
            />
            <div
              className="absolute -bottom-32 -left-16 h-64 w-[65%] rotate-6 rounded-[50%] bg-[#0c7953]/70"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-40 right-[-8%] h-72 w-[70%] -rotate-6 rounded-[50%] bg-[#15916a]/60"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-9 lg:grid-cols-[.68fr_1.32fr] lg:gap-14">
              <div className="mx-auto w-full max-w-[310px] rounded-[28px] bg-white/95 p-5 shadow-2xl sm:p-7">
                <img
                  src="/assets/clube-aventureiros.png"
                  alt="Logo oficial do Clube de Aventureiros"
                  className="h-auto w-full"
                />
              </div>
              <div className="text-center lg:text-left">
                <span className="inline-flex rounded-full border border-[#e6c141]/40 bg-[#e6c141]/15 px-4 py-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#f5d96d]">
                  Em breve na nossa escola
                </span>
                <h2 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-[-.04em] sm:text-5xl lg:text-wrap">
                  Uma nova aventura está chegando!
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 lg:mx-0">
                  Em breve, iremos abrir as inscrições do Clube de Aventureiros diretamente na nossa
                  escola. Prepare-se para viver novas experiências, desenvolver habilidades, fazer
                  amizades e aprender valores que levará para a vida toda!
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0d273d] text-white">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <img
              src="/assets/logo-ea-branco.svg"
              alt="Educação Adventista"
              className="h-12 w-auto"
            />
            <p className="mt-5 max-w-sm text-xs leading-6 text-white/55">
              Escola Adventista Pr. Francisco Cordas
              <br />
              Jardim Nosso Amiguinho
            </p>
          </div>
          <div>
            <b className="text-sm">Navegação</b>
            <div className="mt-4 flex flex-col gap-3 text-xs text-white/55">
              <a href="#sobre">A escola</a>
              <a href="#ensino">Níveis de ensino</a>
              <a href="#experiencias">Experiências</a>
              <a href="#matricula">Matrículas</a>
            </div>
          </div>
          <div>
            <b className="text-sm">Contacto</b>
            <div className="mt-4 flex flex-col gap-3 text-xs text-white/55">
              <a href="tel:+2382324548" target="_blank" rel="noopener noreferrer">232 45 48</a>
              <a href="mailto:escolaadventista.sv@gmail.com" target="_blank" rel="noopener noreferrer">escolaadventista.sv@gmail.com</a>
              <span>Praça Nova, Mindelo</span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-5 text-[11px] text-white/40 sm:flex-row sm:justify-between sm:px-8">
            <div className="flex flex-col items-baseline gap-x-2 min-[440px]:flex-row">
              <span>© 2026 Escola Adventista de São Vicente</span>
              <span aria-hidden="true" className="hidden min-[440px]:inline">|</span>
              <span className="whitespace-nowrap">
                desenvolvido por{" "}
                <a
                  href="https://inovawebdesigns.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#e6c141] hover:underline focus-visible:text-[#e6c141]"
                >
                  inovawebdesigns
                </a>
              </span>
            </div>
            <span>Educar para a Eternidade</span>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}
