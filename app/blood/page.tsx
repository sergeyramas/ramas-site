import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  AudioLines,
  Camera,
  Check,
  Clapperboard,
  Cpu,
  Film,
  Layers,
  Mic,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Blood Studio Pack — 3D-киностудия, AI-звук и язык для агентов",
  description:
    "Новогодний подарок-идея от Сергея Рамаса к 2027 году: связка Blood 0.0.28, Bloodshot 0.1.1 и Bloodsynth 0.21.0 (pre-alpha) для ИИ-видео, говорящих аватаров и вайб-кодинга.",
  keywords: [
    "Blood Studio Pack",
    "Blood 0.0.28",
    "Bloodshot 0.1.1",
    "Bloodsynth 0.21.0",
    "ИИ видео превиз",
    "3D линейка",
    "Тест кино по блогеру",
    "говорящие аватары",
    "вайб-кодинг",
    "Сергей Рамас",
  ],
  alternates: { canonical: "/blood" },
  openGraph: {
    title: "Blood Studio Pack · Сергей Рамас",
    description:
      "3D-превиз за 1–2 с за $0, редактируемые слои звука Bloodsynth и быстрый язык Blood для ИИ-агентов.",
    url: "/blood",
    type: "website",
    images: [{ url: "/blood/celadon.jpg", width: 1280, height: 720 }],
  },
};

const GITHUB_REPO = "https://github.com/sergeyramas/blood-studio-pack";

const tools = [
  {
    number: "01",
    name: "Blood 0.0.28",
    author: "Anomaly · создатели OpenCode",
    badge: "~260 МБ · системный язык",
    summary:
      "Быстрый системный язык со скоростью близкой к Rust. Главная фишка для ИИ-агентов — проверяет код и ловит ошибки на лету, в отличие от C++, где у агентов всё падает.",
    points: [
      "Ультралёгкие утилиты и промо-игры в килобайтах/мегабайтах вместо Electron и 20 ГБ Unity",
      "Компилятор страхует агента до запуска — меньше циклов отладки и слитых токенов",
      "Ставится одной командой через Homebrew",
    ],
    install: "brew install anomalyco/tap/blood",
  },
  {
    number: "02",
    name: "Bloodshot 0.1.1",
    author: "Anomaly · Apple Silicon (macOS 15+)",
    badge: "14,3 МБ · code-first 3D-студия",
    summary:
      "Бесплатная 3D-киностудия, которой управляет код и JSON. Нужна, чтобы за 1–2 секунды и $0 проверить мизансцену, свет и несколько камер до дорогого видеогенератора.",
    points: [
      "Встроенный JSON-движок (bloodshot project) и мульти-камеры --views \"-45,0,45\"",
      "Нативный вьюер bloodshot view: сравнение 1/2/3, пометка A, заметка T, Space, ←/→",
      "Контакт-листы sheet, приёмка qa, 2D-трекинг плоскостей track и performance",
    ],
    install: "brew install anomalyco/tap/bloodshot",
  },
  {
    number: "03",
    name: "Bloodsynth 0.21.0",
    author: "Build 43 · LordEmonad/bloodsynth",
    badge: "Pre-alpha · AI-звук и Foley на Blood",
    summary:
      "Открытый AI-native саунд-дизайн, Foley и синтезатор под macOS 15+ Apple Silicon. Пишешь сцену словами — получаешь редактируемые слои звука вместо монолитного WAV.",
    points: [
      "113 инструментов Rack, 67 жестов, 1000 патчей Forge, до 512 дорожек 48 kHz",
      "AU / VST3 / CLAP плагины и общая связка с Bloodshot",
      "Собирается из исходников с закреплённым Blood 0.0.23 в .toolchain/ (не мешает системному 0.0.28)",
    ],
    install: "git clone https://github.com/LordEmonad/bloodsynth.git",
  },
];

const benchmarks = [
  {
    metric: "1,93 с",
    cmd: "bloodshot demo celadon",
    detail: "Path-traced 3D-сцена · 2,3 МБ PNG · без облачных GPU",
  },
  {
    metric: "~1 с",
    cmd: "--set key_x=3.2 --set glaze=0.75",
    detail: "Мгновенная смена света и матовости материала в той же сцене",
  },
  {
    metric: "< 2 с",
    cmd: '--views "-45,0,45"',
    detail: "Сразу 3 ракурса одной сцены за один вызов · 6,7 МБ PNG",
  },
  {
    metric: "0,126 с",
    cmd: "bloodshot demo copper_relay",
    detail: "2D motion-сцена · 2,7 МБ PNG · почти моментально",
  },
];

const cinemaSteps = [
  {
    step: "01",
    title: "3D-линейка из серых примитивов",
    text: "Собираем геометрию сцены в Bloodshot (или Blender), выставляем масштаб, свет и снимаем 5–6 камер: Top, Wide, Close, OTS, Reverse.",
  },
  {
    step: "02",
    title: "Фотореализм на 2 опорах + 3 уровня зерна",
    text: "«Одеваем» каждый серый ракурс в Nano Banana 3 / Seedream по 2 рефам: серый 3D-кадр + Мастер-кадр (Location Sheet). Зерно держим в 3 слоя: Location Sheet, промпт и тонкий 35 мм оверлей на посте.",
  },
  {
    step: "03",
    title: "Дешёвый Дубль-1 и правки голосом",
    text: "Проверяем движение в MAGI-2.5 / Kling 4.5 / Muse 2 / Omni Flash. Смотрим глазами и диктуем правки голосом — не загружаем видео-дубль обратно в LLM.",
  },
  {
    step: "04",
    title: "4 чистых слоя звука (−14 LUFS, LRA ~10 LU)",
    text: "Voice References (ElevenLabs / Seed Audio 1.5) + редактируемый Foley и подклад из Bloodsynth, чтобы всё звучало как кино.",
  },
];

export default function BloodPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-14 sm:pt-20 pb-24">
      {/* Header */}
      <header className="border-b border-border pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow rise rise-1">
            Новогодний подарок-идея к 2027 году · 31.12.2026
          </p>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card font-mono text-[11px] uppercase tracking-wider text-accent">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Pre-alpha · R&amp;D и превизы
          </span>
        </div>

        <h1 className="display rise rise-2 mt-6 text-5xl sm:text-7xl max-w-4xl">
          Blood Studio Pack
        </h1>
        <p className="rise rise-3 mt-6 max-w-3xl text-base sm:text-xl text-fg/90 leading-relaxed">
          Связка из трёх бесплатных pre-alpha инструментов —{" "}
          <span className="font-semibold">Blood</span>,{" "}
          <span className="font-semibold">Bloodshot</span> и{" "}
          <span className="font-semibold">Bloodsynth</span> — чтобы проверять 3D-камеры за
          1–2 секунды до траты GPU, двигать каждый звук по таймингу и писать лёгкие утилиты
          руками ИИ-агентов.
        </p>

        <div className="rise rise-4 mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            GitHub · blood-studio-pack <ArrowUpRight size={16} />
          </Link>
          <a
            href="#install"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-border bg-card text-fg hover:border-accent hover:text-accent transition-colors"
          >
            Установить на Mac <Terminal size={15} />
          </a>
          <Link
            href="https://t.me/Sergeyramas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-border bg-card text-muted hover:border-accent hover:text-accent transition-colors"
          >
            Telegram · @Sergeyramas <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      {/* Benchmarks M5 */}
      <section className="mt-14 sm:mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <p className="eyebrow">Реальные замеры на Mac M5 · 31.12.2026</p>
          <span className="font-mono text-xs text-subtle">локально · $0 за рендер</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benchmarks.map((item) => (
            <div
              key={item.cmd}
              className="edge rounded-2xl border border-border bg-card p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="display italic text-4xl sm:text-5xl text-accent">
                  {item.metric}
                </div>
                <p className="mt-3 font-mono text-xs text-fg break-all">{item.cmd}</p>
              </div>
              <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Three tools */}
      <section className="mt-20 sm:mt-24">
        <div className="max-w-2xl mb-10">
          <p className="eyebrow">Состав пакета</p>
          <h2 className="display text-3xl sm:text-5xl mt-3">
            Три инструмента. Один рабочий контур.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <article
              key={tool.name}
              className="edge rounded-2xl border border-border bg-card p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="display italic text-3xl text-accent">{tool.number}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-subtle text-right">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="display text-2xl sm:text-3xl mt-4">{tool.name}</h3>
                <p className="mt-1 font-mono text-[11px] text-muted">{tool.author}</p>
                <p className="mt-4 text-sm text-muted leading-relaxed">{tool.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {tool.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-fg/90 leading-relaxed">
                      <Check size={14} className="text-accent shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <pre className="rounded-xl border border-border bg-bg px-3.5 py-2.5 font-mono text-[11px] text-fg overflow-x-auto">
                  <code>{tool.install}</code>
                </pre>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Live visual demos */}
      <section className="mt-20 sm:mt-24">
        <div className="max-w-2xl mb-10">
          <p className="eyebrow">Демо-рендеры Bloodshot 0.1.1</p>
          <h2 className="display text-3xl sm:text-5xl mt-3">
            A/B света, 3 камеры разом и 2D motion.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
            Все четыре кадра сняты локально на Mac M5 без очередей и облачного биллинга.
          </p>
        </div>

        {/* A/B comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure className="rounded-2xl border border-border bg-card p-3 overflow-hidden">
            <div className="rounded-xl overflow-hidden bg-bg">
              <Image
                src="/blood/celadon.jpg"
                alt="Bloodshot demo celadon — базовый path-traced 3D рендер за 1,93 с"
                width={1280}
                height={720}
                className="w-full h-auto block"
                unoptimized
              />
            </div>
            <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between gap-3 text-xs">
              <span className="font-mono text-fg">A · bloodshot demo celadon</span>
              <span className="font-mono text-accent">1,93 с · 2,3 МБ PNG</span>
            </figcaption>
          </figure>

          <figure className="rounded-2xl border border-border bg-card p-3 overflow-hidden">
            <div className="rounded-xl overflow-hidden bg-bg">
              <Image
                src="/blood/celadon-right-matte.jpg"
                alt="Bloodshot demo celadon со сменой света key_x=3.2 и матовостью glaze=0.75 за ~1 с"
                width={1280}
                height={720}
                className="w-full h-auto block"
                unoptimized
              />
            </div>
            <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between gap-3 text-xs">
              <span className="font-mono text-fg">B · --set key_x=3.2 --set glaze=0.75</span>
              <span className="font-mono text-accent">~1 с · новый свет и мат</span>
            </figcaption>
          </figure>
        </div>

        {/* 3 views + 2D motion */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <figure className="lg:col-span-7 rounded-2xl border border-border bg-card p-3 overflow-hidden flex flex-col justify-between">
            <div className="rounded-xl overflow-hidden bg-bg my-auto">
              <Image
                src="/blood/celadon-3views.jpg"
                alt="Bloodshot мульти-ракурс: 3 камеры одной сцены (-45, 0, 45) меньше чем за 2 с"
                width={1600}
                height={300}
                className="w-full h-auto block"
                unoptimized
              />
            </div>
            <figcaption className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-mono text-fg">--views &quot;-45,0,45&quot; · 3 ракурса разом</span>
              <span className="font-mono text-accent">&lt; 2 с · 6,7 МБ PNG</span>
            </figcaption>
          </figure>

          <figure className="lg:col-span-5 rounded-2xl border border-border bg-card p-3 overflow-hidden flex flex-col justify-between">
            <div className="rounded-xl overflow-hidden bg-bg">
              <Image
                src="/blood/copper-relay.jpg"
                alt="Bloodshot 2D motion сцена copper_relay за 0,126 с"
                width={1280}
                height={720}
                className="w-full h-auto block"
                unoptimized
              />
            </div>
            <figcaption className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-mono text-fg">bloodshot demo copper_relay (2D)</span>
              <span className="font-mono text-accent">0,126 с · 2,7 МБ PNG</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Scenario 1: Cinema Test */}
      <section className="mt-20 sm:mt-24 rounded-3xl border border-border bg-card p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Сценарий 1 · ИИ-кино и превиз</p>
            <h2 className="display text-3xl sm:text-4xl mt-3">
              Протокол «Тест кино по блогеру»
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
            <Clapperboard size={15} className="text-accent" />
            Dan Kieft × 451° × Гагарин × 3D-линейка
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cinemaSteps.map((s) => (
            <div key={s.step} className="rounded-2xl border border-border bg-bg p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="display italic text-2xl text-accent">{s.step}</span>
                <h3 className="text-base sm:text-lg font-semibold text-fg">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Scenario 2 & 3: Avatars + Vibe Coding */}
      <section className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-accent font-mono text-xs uppercase tracking-wider">
            <Mic size={15} />
            Сценарий 2 · Говорящие аватары + B-roll
          </div>
          <h3 className="display text-2xl sm:text-3xl mt-4">
            Идея-подарок для создателей аватаров
          </h3>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            Сделано как новогодний подарок-идея для Андрея Дроботина, Тараса и всех, кто
            строит видео-конвейеры:
          </p>
          <ul className="mt-5 space-y-3 text-sm text-fg/90 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <AudioLines size={16} className="text-accent shrink-0 mt-0.5" />
              <span>
                <strong>Bloodsynth:</strong> пишешь сцену словами (<em>«rain on a copper roof while a dog barks twice behind a closed door, 8s»</em>) — получаешь <strong>редактируемые слои</strong>. Сдвинуть звук на +0.5 с под паузу аватара можно без перегенерации всего микса.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Camera size={16} className="text-accent shrink-0 mt-0.5" />
              <span>
                <strong>Bloodshot:</strong> 3D-блокинг B-roll сцен и тест света за 1–2 с за $0 до запуска GPU (<code>Wan 2.2</code> / <code>Seedance</code> / <code>Flow</code>), плюс <code>track</code>, <code>sheet</code> и <code>qa</code>.
              </span>
            </li>
          </ul>
        </article>

        <article className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-accent font-mono text-xs uppercase tracking-wider">
            <Cpu size={15} />
            Сценарий 3 · Вайб-кодинг
          </div>
          <h3 className="display text-2xl sm:text-3xl mt-4">
            Лёгкие утилиты и промо-игры на Blood
          </h3>
          <p className="mt-3 text-sm text-muted leading-relaxed">
            Когда нужен лид-магнит, консольная тулза, парсер или простая мини-игра без
            тяжёлых обёрток:
          </p>
          <ul className="mt-5 space-y-3 text-sm text-fg/90 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <Sparkles size={16} className="text-accent shrink-0 mt-0.5" />
              <span>
                <strong>Вес в килобайтах/мегабайтах</strong> вместо Electron и 20 ГБ Unity — скачивается и запускается мгновенно.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Wrench size={16} className="text-accent shrink-0 mt-0.5" />
              <span>
                <strong>Компилятор страхует агента:</strong> <code>Blood</code> проверяет типы и ошибки на лету, поэтому ИИ-агент не застревает в падениях, как на C++.
              </span>
            </li>
          </ul>
        </article>
      </section>

      {/* Install block */}
      <section id="install" className="mt-20 sm:mt-24">
        <div className="max-w-2xl mb-8">
          <p className="eyebrow">Быстрый старт</p>
          <h2 className="display text-3xl sm:text-5xl mt-3">
            Установка и тест за 2 минуты
          </h2>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-2">
              1. Установка Blood и Bloodshot через Homebrew (macOS Apple Silicon)
            </p>
            <pre className="rounded-xl border border-border bg-bg p-4 font-mono text-xs sm:text-sm text-fg overflow-x-auto leading-relaxed">
              <code>{`brew install anomalyco/tap/blood
brew install anomalyco/tap/bloodshot

# Если Homebrew спросит доверие к формулам:
brew trust --formula anomalyco/tap/blood
brew trust --formula anomalyco/tap/bloodshot`}</code>
            </pre>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-2">
              2. Или сразу весь пакет с промптами, чек-листом и опцией сборки Bloodsynth Core
            </p>
            <pre className="rounded-xl border border-border bg-bg p-4 font-mono text-xs sm:text-sm text-fg overflow-x-auto leading-relaxed">
              <code>{`git clone https://github.com/sergeyramas/blood-studio-pack.git
cd blood-studio-pack && chmod +x install.sh
./install.sh                    # Blood 0.0.28 + Bloodshot 0.1.1
./install.sh --with-bloodsynth  # + сборка Bloodsynth Core в изолированном .toolchain/`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Honest limits & platforms */}
      <section className="mt-14 rounded-3xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <ShieldAlert size={20} className="text-accent shrink-0 mt-1" />
          <div>
            <h2 className="display text-2xl sm:text-3xl">
              Честно об ограничениях и платформах
            </h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-muted leading-relaxed">
              <div>
                <p className="font-semibold text-fg">Статус: Pre-alpha</p>
                <p className="mt-1.5">
                  Все три инструмента (<code>Blood 0.0.28</code>, <code>Bloodshot 0.1.1</code>,{" "}
                  <code>Bloodsynth 0.21.0</code>) находятся на ранней стадии. Они отлично
                  подходят для превизов, экспериментов, промо-игр и утилит — но не для
                  критичного клиентского продакшена под жёсткими дедлайнами.
                </p>
              </div>
              <div>
                <p className="font-semibold text-fg">Mac vs Linux vs Windows (RTX 4050)</p>
                <p className="mt-1.5">
                  <code>Bloodshot</code> и <code>Bloodsynth</code> нативно сделаны под{" "}
                  <strong>Mac Apple Silicon (M1+, macOS 15+)</strong>. На Linux x86-64 есть
                  экспериментальный CLI, на Windows (например, RTX 4050) — экспериментальная
                  сборка. Но сам <strong>подход</strong> (3D-линейка → несколько ракурсов →
                  Location Sheet с зерном → 4 чистых слоя звука) работает на любой машине
                  через Blender и ваш DAW.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-10">
        <div className="flex items-center gap-3 text-sm text-muted">
          <Film size={16} className="text-accent" />
          <span>Внутри GitHub-репо лежат 5 готовых промптов, чек-лист «Тест кино по блогеру» и гайд для аватаров.</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            style={{ background: "var(--fg)", color: "var(--bg)" }}
          >
            Открыть GitHub <ArrowUpRight size={15} />
          </Link>
          <Link
            href="/solutions/blood-studio-pack"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-border bg-card text-fg hover:border-accent hover:text-accent transition-colors"
          >
            Карточка в Solutions <Layers size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
