import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ShoppingBag } from "lucide-react";
import platedRedSeaweed from "@/assets/shop/plated-red-seaweed.webp";
import redSeaweedCloseup from "@/assets/shop/red-seaweed-closeup.webp";
import redSeaweedServing from "@/assets/shop/red-seaweed-serving.webp";

const PAGE_URL = "https://veggy-delights-hub.lovable.app/seaweed-guide";

export const Route = createFileRoute("/seaweed-guide")({
  head: () => ({
    meta: [
      { title: "紅毛苔知識與食用方式｜萍日有光" },
      {
        name: "description",
        content: "認識紅毛苔，分辨烘焙調味款與無調味原片，查看直接食用、平底鍋、烤箱餘溫、熱湯料理與保存方式。",
      },
      { property: "og:title", content: "紅毛苔知識與食用方式｜萍日有光" },
      {
        property: "og:description",
        content: "烘焙調味款開封即食；無調味原片需料理。以清楚步驟了解平底鍋、烤箱餘溫與湯品方式。",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: SeaweedGuide,
});

const PAN_STEPS = [
  ["輕撕原片", "用手將原片輕撕成適口大小，放入乾鍋，不先加油。"],
  ["小火或餘溫", "以小火輕翻；也可先預熱鍋具，關火後利用餘溫輕翻。"],
  ["觀察酥脆度", "隨時觀察，至乾燥酥脆後離火，再依個人喜好少量調味。"],
] as const;

const OVEN_STEPS = [
  ["撕小並攤薄", "將原片撕成適口大小，均勻攤薄，盡量避免重疊。"],
  ["預熱後用餘溫", "烤箱預熱後關閉加熱，利用餘溫分次短烘。"],
  ["分次查看", "每次短烘後觀察乾燥與酥脆程度，再決定是否繼續；不套用固定溫度或分鐘數。"],
] as const;

const SOUP_STEPS = [
  ["撕成適口大小", "依湯品與個人食用習慣，將無調味原片撕小。"],
  ["放入熱湯加熱", "把原片放入熱湯並繼續加熱，不是只用熱水沖泡。"],
  ["依指示調整", "加熱與口感依商品包裝指示及個人喜好調整。"],
] as const;

function SeaweedGuide() {
  return (
    <div className="min-h-screen bg-cream font-sans text-forest">
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
          <Link to="/" className="font-serif text-xl font-black tracking-[0.08em] md:text-2xl" aria-label="回到萍日有光首頁">
            萍日有光
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex" aria-label="食用指南導覽">
            <a href="#difference" className="hover:text-moss">兩款差異</a>
            <a href="#ready-to-eat" className="hover:text-moss">烘焙款吃法</a>
            <a href="#raw-cooking" className="hover:text-moss">原片料理</a>
            <a href="#storage" className="hover:text-moss">保存方式</a>
            <Link to="/" className="inline-flex items-center gap-2 font-bold text-moss hover:text-forest">
              <ArrowLeft className="size-4" /> 返回選購
            </Link>
          </nav>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-moss md:hidden">
            <ArrowLeft className="size-4" /> 返回商店
          </Link>
        </div>
      </header>

      <main>
        <section className="border-b border-forest/10 bg-card">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_0.9fr] lg:items-stretch">
            <div className="flex flex-col justify-center px-6 py-14 sm:py-18 lg:px-10 lg:py-20">
              <p className="text-sm font-black tracking-[0.18em] text-moss">紅毛苔食用指南</p>
              <h1 className="mt-4 max-w-2xl font-serif text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                紅毛苔知識與食用方式
              </h1>
              <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-forest/75">
                紅毛苔是紅藻類食品。食用前先分辨烘焙調味款與無調味原片，再選擇適合的方式享用或料理。
              </p>
              <a href="#difference" className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-forest px-6 py-3.5 font-black text-cream shadow-lg shadow-forest/15 hover:bg-moss">
                先看兩款差異 <ArrowRight className="size-5" />
              </a>
            </div>
            <div className="min-h-72 sm:min-h-96 lg:min-h-full">
              <img src={redSeaweedServing} alt="盤中烘焙紅毛苔的食用情境" className="h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <nav aria-label="指南目錄" className="border-b border-forest/10 bg-cream px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-lg flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-bold">
            <a href="#difference" className="text-moss">兩款差異</a>
            <a href="#ready-to-eat" className="text-moss">烘焙款吃法</a>
            <a href="#raw-cooking" className="text-moss">原片料理</a>
            <a href="#storage" className="text-moss">保存方式</a>
          </div>
        </nav>

        <section id="difference" className="scroll-mt-24 py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-black tracking-[0.16em] text-moss">先分清楚，再享用</p>
              <h2 className="mt-3 font-serif text-3xl font-black sm:text-4xl">即食款與原片，食用方式不同</h2>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-forest/10 bg-card p-6 shadow-lg shadow-forest/5 sm:p-8">
                <span className="text-sm font-black text-moss">烘焙調味款</span>
                <h3 className="mt-3 font-serif text-2xl font-black">開封即食</h3>
                <p className="mt-4 leading-7 text-forest/70">已經烘焙與調味，開封後可直接食用，也能搭配飯、粥一起享用。</p>
                <p className="mt-5 flex items-start gap-2 text-sm font-bold leading-6"><Check className="mt-1 size-4 shrink-0 text-moss" />不需再烘焙，直接吃或配餐都方便。</p>
              </article>
              <article className="rounded-2xl border border-forest/10 bg-card p-6 shadow-lg shadow-forest/5 sm:p-8">
                <span className="text-sm font-black text-moss">無調味原片</span>
                <h3 className="mt-3 font-serif text-2xl font-black">需要先料理</h3>
                <p className="mt-4 leading-7 text-forest/70">原片不是開封即食款，可用平底鍋或烤箱餘溫烘至酥脆，也可放入熱湯繼續加熱。</p>
                <p className="mt-5 flex items-start gap-2 text-sm font-bold leading-6"><Check className="mt-1 size-4 shrink-0 text-moss" />不要把原片與烘焙調味款混為同一種吃法。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="ready-to-eat" className="scroll-mt-24 border-y border-forest/10 bg-card py-14 lg:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
            <div className="overflow-hidden rounded-3xl">
              <img src={platedRedSeaweed} alt="搭配日常餐盤享用的烘焙紅毛苔" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
            <div>
              <p className="text-sm font-black tracking-[0.16em] text-moss">烘焙調味款</p>
              <h2 className="mt-3 font-serif text-3xl font-black sm:text-4xl">打開就能吃，也能簡單配餐</h2>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <StepCard number="1" title="直接食用" text="開封後即可享用，不需再加熱或調味。" />
                <StepCard number="2" title="搭配飯粥" text="依個人喜好搭配飯、粥，作為日常餐桌的一份海味小食。" />
              </div>
            </div>
          </div>
        </section>

        <section id="raw-cooking" className="scroll-mt-24 py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <p className="text-sm font-black tracking-[0.16em] text-moss">無調味原片</p>
                <h2 className="mt-3 font-serif text-3xl font-black sm:text-4xl">三種料理方式</h2>
              </div>
              <p className="max-w-2xl leading-7 text-forest/70 lg:justify-self-end">原片需要料理。無論使用哪一種方式，都請隨時觀察原片狀態，並依商品包裝指示與個人口感調整。</p>
            </div>

            <MethodGuide title="平底鍋｜乾鍋輕翻" steps={PAN_STEPS} />
            <MethodGuide title="烤箱｜預熱後餘溫分次短烘" steps={OVEN_STEPS} />
            <MethodGuide title="湯品｜放入熱湯繼續加熱" steps={SOUP_STEPS} />

            <div className="mt-10 overflow-hidden rounded-3xl bg-forest text-cream">
              <div className="grid lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                <img src={redSeaweedCloseup} alt="無調味紅毛苔原片近拍" className="h-full min-h-64 w-full object-cover" loading="lazy" />
                <div className="p-7 sm:p-9">
                  <h3 className="font-serif text-2xl font-black">料理原片的小提醒</h3>
                  <p className="mt-4 leading-7 text-cream/75">乾烘時以乾燥酥脆為觀察重點；調味在烘好後依喜好少量加入。加入湯品時要繼續加熱，不把沖熱水當成原片的即食方式。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="storage" className="scroll-mt-24 border-y border-forest/10 bg-card py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <p className="text-sm font-black tracking-[0.16em] text-moss">保存方式</p>
            <h2 className="mt-3 font-serif text-3xl font-black sm:text-4xl">密封、乾燥，並核對包裝效期</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["開封後密封", "食用後將包裝確實密封，減少與空氣接觸。"],
                ["放陰涼乾燥處", "選擇陰涼、乾燥的保存位置。"],
                ["避免高溫潮濕", "不要放在高溫或潮濕環境中。"],
                ["效期看包裝", "有效期限與保存標示，以各商品實際包裝為準。"],
              ].map(([title, text]) => (
                <article key={title} className="rounded-2xl border border-forest/10 bg-cream p-5">
                  <Check className="size-5 text-moss" />
                  <h3 className="mt-4 font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-forest/65">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
            <p className="text-sm font-black tracking-[0.16em] text-moss">選好適合你的紅毛苔</p>
            <h2 className="mt-3 font-serif text-3xl font-black sm:text-4xl">想直接享用，還是自己料理？</h2>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/" hash="buy" className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-4 font-black text-cream shadow-lg shadow-forest/15 hover:bg-moss">
                <ShoppingBag className="size-5" /> 選購烘焙紅毛苔
              </Link>
              <Link to="/" hash="raw" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-forest bg-card px-6 py-4 font-black text-forest hover:bg-sand/35">
                選購原片 <ArrowRight className="size-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/10 bg-forest px-5 py-9 text-cream">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-xl font-black tracking-[0.08em]">萍日有光</p>
            <p className="mt-2 text-sm text-cream/60">食品資訊與有效期限以實際包裝為準。</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-cream/80 hover:text-cream">
            <ArrowLeft className="size-4" /> 回首頁選購
          </Link>
        </div>
      </footer>
    </div>
  );
}

function StepCard({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="rounded-2xl border border-forest/10 bg-cream p-5">
      <span className="grid size-8 place-items-center rounded-full bg-forest text-sm font-black text-cream">{number}</span>
      <h3 className="mt-4 font-black">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-forest/65">{text}</p>
    </article>
  );
}

function MethodGuide({ title, steps }: { title: string; steps: readonly (readonly [string, string])[] }) {
  return (
    <div className="mt-10 border-t border-forest/15 pt-8">
      <h3 className="font-serif text-2xl font-black">{title}</h3>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {steps.map(([stepTitle, text], index) => (
          <StepCard key={stepTitle} number={String(index + 1)} title={stepTitle} text={text} />
        ))}
      </div>
    </div>
  );
}
