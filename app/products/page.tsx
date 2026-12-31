import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  AudioLines,
  Bot,
  Check,
  Command,
  Copy,
  ExternalLink,
  FileText,
  History,
  Layers,
  ListChecks,
  Mic,
  Search,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Продукты",
  description:
    "Мои приложения и сервисы: «Диктофон» — локальная замена MacWhisper для macOS, и «ИИ Польза» — Telegram-бот и mini app, которые превращают YouTube в разборы, пошаговые гиды и вики.",
  keywords: [
    "Сергей Рамас продукты",
    "Диктофон macOS",
    "замена MacWhisper",
    "ИИ Польза",
    "разбор YouTube",
    "AI продукты",
    "транскрибация macOS",
    "Telegram бот",
  ],
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Продукты · Сергей Рамас",
    description:
      "«Диктофон» — замена MacWhisper для macOS. «ИИ Польза» — Telegram-бот и mini app для разборов YouTube.",
    url: "/products",
    type: "website",
  },
};

type Product = {
  number: string;
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: string;
  accentSoft: string;
  features: { icon: typeof Mic; title: string; text: string }[];
  stack: string[];
  status: string;
  actions: { label: string; href: string; external?: boolean; primary?: boolean }[];
};

const products: Product[] = [
  {
    number: "01",
    slug: "diktofon",
    name: "Диктофон",
    kicker: "macOS · диктовка и расшифровка",
    tagline: "Замена MacWhisper, которая живёт в меню-баре и не отправляет голос в облако.",
    description:
      "Собственная программа для диктовки и расшифровки разговоров на Mac. Нажал правый Command — говоришь, а текст сам вставляется в активное приложение. Для звонков пишется и микрофон, и звук Мака: разговор расшифровывается репликами «Вы» и «Собеседник».",
    image: "/products/diktofon.svg",
    imageAlt:
      "Окно приложения «Диктофон»: запись разговора, волна, реплики Вы и Собеседник, история записей",
    accent: "#3b6ff5",
    accentSoft: "rgba(59, 111, 245, 0.12)",
    features: [
      {
        icon: Command,
        title: "Правый Command",
        text: "Короткое нажатие — начать и закончить диктовку. Текст сразу вставляется туда, где стоит курсор.",
      },
      {
        icon: AudioLines,
        title: "Две дорожки",
        text: "Микрофон и звук Мака пишутся отдельно: в звонке видно, кто что сказал, без эха и путаницы.",
      },
      {
        icon: ShieldCheck,
        title: "Локально и приватно",
        text: "Распознавание идёт на самом Mac через FluidAudio. Аудио и тексты не уходят на сторонние серверы.",
      },
      {
        icon: History,
        title: "История и черновики",
        text: "Записи собираются по дням, текст виден уже во время записи, а микрофон можно выбрать в меню значка.",
      },
    ],
    stack: ["Swift", "SwiftUI", "AppKit", "Core Audio", "FluidAudio"],
    status: "v0.6.2 · macOS · меню-бар",
    actions: [
      { label: "Запросить доступ", href: "https://t.me/Sergeyramas", external: true, primary: true },
    ],
  },
  {
    number: "02",
    slug: "ii-polza",
    name: "ИИ Польза",
    kicker: "Telegram-бот · mini app · база знаний",
    tagline: "YouTube → карточка → глубокий разбор → пошаговый гид → вики. Без ручного копирования.",
    description:
      "Telegram-бот и мини-приложение, которые следят за плейлистом «Ии польза». Новый ролик превращается в карточку с вердиктом, затем — в глубокий разбор с кадрами и таймкодами, пошаговый гид и статью в Obsidian-вики. А промпт для агента копируется одной кнопкой.",
    image: "/products/ii-polza.svg",
    imageAlt:
      "Схема «ИИ Польза»: YouTube-плейлист, карточка, глубокий разбор, пошаговый гид, вики и Telegram mini app",
    accent: "#e8662c",
    accentSoft: "rgba(232, 102, 44, 0.13)",
    features: [
      {
        icon: Video,
        title: "Следит за плейлистом",
        text: "Сам забирает новые видео из YouTube-плейлиста, делает карточку и присылает её в Telegram с кнопками действий.",
      },
      {
        icon: FileText,
        title: "Глубокий разбор",
        text: "Транскрипт + ключевые кадры: что на экране, точные команды, ссылки на моменты и вердикт «смотреть / фрагмент / мимо».",
      },
      {
        icon: ListChecks,
        title: "Пошаговый гид",
        text: "Если в ролике есть инструкция — установка, настройка, запуск — бот собирает шаги с командами и названиями кнопок.",
      },
      {
        icon: Copy,
        title: "Копировать для агента",
        text: "Одна кнопка копирует готовую пометку со ссылкой и путём к разбору в вики: вставил Claude или Codex — и он уже в контексте.",
      },
      {
        icon: Bot,
        title: "Команды в Telegram",
        text: "/parse — разобрать ссылку или проверить список, /guide — пошаговый гид, /content — материалы, /copy — пометка для агента.",
      },
      {
        icon: Search,
        title: "База и mini app",
        text: "Поиск по разборам, фильтры по темам, оценки полезности и отдельная мобильная витрина для всей библиотеки.",
      },
    ],
    stack: ["Python", "Telegram Bot API", "Telegram WebApp", "Whisper / субтитры", "LLM", "Вики"],
    status: "Telegram · @ii_polza_bot · web app",
    actions: [
      { label: "Открыть приложение", href: "https://yt-kb-map.vercel.app/tg/", external: true, primary: true },
      { label: "Написать боту", href: "https://t.me/ii_polza_bot", external: true },
    ],
  },
];

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-16 sm:pt-20 pb-24">
      {/* Header */}
      <header className="border-b border-border pb-10 sm:pb-14 mb-16 sm:mb-24">
        <div className="flex items-end justify-between gap-6">
          <p className="eyebrow rise rise-1">Продукты · свои инструменты</p>
          <span className="eyebrow rise rise-1">
            <span className="text-fg">02</span>
            <span className="text-subtle"> / продукта</span>
          </span>
        </div>
        <h1 className="display rise rise-2 mt-5 text-5xl sm:text-7xl max-w-4xl">
          Делаю инструменты, которыми пользуюсь сам.
        </h1>
        <p className="rise rise-3 mt-6 max-w-2xl text-base sm:text-lg text-muted leading-relaxed">
          Без подписок, лишних настроек и облачной зависимости. Сначала появляется
          собственная боль — потом приложение, которое её закрывает. Вот два
          продукта, которые уже работают каждый день.
        </p>
      </header>

      {/* Products */}
      <div className="space-y-24 sm:space-y-32">
        {products.map((product, index) => {
          const reversed = index % 2 === 1;
          return (
            <article
              key={product.slug}
              id={product.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                <div
                  className="group relative rounded-[28px] border border-border bg-card p-2 sm:p-3 shadow-[0_24px_70px_-32px_rgba(26,23,20,0.45)] overflow-hidden"
                  style={{ background: `linear-gradient(145deg, ${product.accentSoft}, transparent 45%), var(--card)` }}
                >
                  <div className="rounded-[20px] overflow-hidden bg-[#0b1220]">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      width={1200}
                      height={760}
                      className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                      priority={index === 0}
                      unoptimized
                    />
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3">
                  <span className="display italic text-3xl" style={{ color: product.accent }}>
                    {product.number}
                  </span>
                  <span className="h-px flex-1" style={{ background: product.accent, opacity: 0.35 }} />
                  <span className="eyebrow" style={{ color: product.accent }}>
                    {product.kicker}
                  </span>
                </div>

                <h2 className="display text-4xl sm:text-5xl mt-5">{product.name}</h2>
                <p className="mt-4 text-lg sm:text-xl text-fg/90 leading-snug font-serif italic">
                  {product.tagline}
                </p>
                <p className="mt-5 text-sm sm:text-base text-muted leading-relaxed">
                  {product.description}
                </p>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                  {product.features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <li key={feature.title} className="flex gap-3">
                        <span
                          className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                          style={{ background: product.accentSoft, color: product.accent }}
                        >
                          <Icon size={15} strokeWidth={2.2} />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-fg">{feature.title}</div>
                          <p className="mt-1 text-[13px] leading-relaxed text-muted">{feature.text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 flex flex-wrap gap-1.5">
                  {product.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-border text-muted bg-card"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                  {product.actions.map((action) => {
                    const cls = action.primary
                      ? "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                      : "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-border bg-card text-fg hover:border-accent hover:text-accent transition-colors";
                    const children = (
                      <>
                        {action.label}
                        {action.external ? <ArrowUpRight size={15} /> : null}
                      </>
                    );
                    return action.external ? (
                      <Link
                        key={action.label}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cls}
                        style={action.primary ? { background: product.accent } : undefined}
                      >
                        {children}
                      </Link>
                    ) : (
                      <Link key={action.label} href={action.href} className={cls}>
                        {children}
                      </Link>
                    );
                  })}
                </div>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-subtle">{product.status}</p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom note */}
      <section className="mt-24 sm:mt-32 rounded-3xl border border-border bg-card p-8 sm:p-10 relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
          style={{ background: "var(--accent)", opacity: 0.12 }}
        />
        <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Как это устроено</p>
            <h2 className="display text-3xl sm:text-4xl mt-3">
              Сначала для себя. Потом — для тех, кому тоже нужно.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              Оба продукта выросли из моей собственной рутины: один — из расшифровки
              звонков и диктовки, второй — из привычки разбирать полезные видео
              вдоль и поперёк. Если тебе нужен такой же инструмент под свою задачу —
              напиши, соберём.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="https://t.me/Sergeyramas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
              style={{ color: "var(--bg)", background: "var(--fg)" }}
            >
              Обсудить продукт <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-border bg-elevated hover:border-accent hover:text-accent transition-colors"
            >
              Смотреть решения <Layers size={16} />
            </Link>
          </div>
        </div>
        <div className="relative mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-widest text-subtle">
          <span className="inline-flex items-center gap-2"><Sparkles size={13} className="text-accent" /> собрано без шаблонов</span>
          <span className="inline-flex items-center gap-2"><Check size={13} className="text-accent" /> работает локально</span>
          <span className="inline-flex items-center gap-2"><ExternalLink size={13} className="text-accent" /> открыто для запросов</span>
        </div>
      </section>
    </div>
  );
}
