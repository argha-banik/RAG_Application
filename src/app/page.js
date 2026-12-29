import Link from "next/link";
import WebGLShader from "./web-gl-shader";

const shellClassName =
  "relative isolate min-h-screen min-w-[320px] bg-[#030304] font-sans text-[#f7f7f8] scheme-dark";
const ctaClassName =
  "inline-flex min-h-[42px] items-center justify-center rounded-full border border-white/25 bg-white/10 px-[18px] text-[0.79rem] font-sans text-white no-underline transition-colors duration-150 hover:border-white/40 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 motion-reduce:transition-none max-[600px]:min-h-[38px] max-[600px]:px-[14px] max-[600px]:text-[0.72rem]";

function BrandLogo() {
  return (
    <a
      className="inline-flex shrink-0 items-center gap-[10px] text-[#f7f7f8] no-underline max-[600px]:gap-[7px]"
      href="#home"
      aria-label="RAG Workspace home"
    >
      <span className="grid size-[29px] place-items-center max-[600px]:size-[25px]">
        <svg
          className="h-full w-full fill-none stroke-[#f4f4f6] stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]"
          viewBox="0 0 32 32"
          aria-hidden="true"
        >
          <path d="M8 8h5m6 0h5M8 16h16M8 24h5m6 0h5M13 8l6 8-6 8" />
          <circle cx="7" cy="8" r="1.5" />
          <circle cx="7" cy="16" r="1.5" />
          <circle cx="7" cy="24" r="1.5" />
          <circle className="fill-[#83dba1] stroke-none" cx="25" cy="8" r="1.5" />
          <circle className="fill-[#83dba1] stroke-none" cx="25" cy="16" r="1.5" />
          <circle className="fill-[#83dba1] stroke-none" cx="25" cy="24" r="1.5" />
        </svg>
      </span>
      <span className="text-[0.77rem] font-bold tracking-[0.19em] max-[600px]:text-[0.7rem]">
        RAG <span className="text-[#83dba1]">WORKSPACE</span>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <div className={shellClassName}>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <WebGLShader />
        <div className="absolute inset-0 h-full w-full bg-[linear-gradient(90deg,#030304_0%,transparent_28%,transparent_72%,#030304_100%),linear-gradient(0deg,#030304_0%,transparent_28%,transparent_72%,#030304_100%)]" />
      </div>

      <header className="sticky top-0 z-10 flex min-h-[82px] items-center justify-between gap-7 border-b border-white/10 bg-[#050507]/70 px-[clamp(20px,5vw,72px)] backdrop-blur-xl max-[600px]:min-h-[74px] max-[600px]:flex-wrap max-[600px]:gap-x-4 max-[600px]:gap-y-[10px] max-[600px]:px-[18px] max-[600px]:py-3">
        <BrandLogo />

        <nav
          className="flex items-center gap-[clamp(20px,3.4vw,48px)] max-[600px]:order-3 max-[600px]:w-full max-[600px]:justify-center max-[600px]:gap-[clamp(28px,9vw,52px)]"
          aria-label="Main navigation"
        >
          <a
            className="text-[0.83rem] text-white/65 no-underline transition-colors duration-150 hover:text-white focus-visible:text-white max-[600px]:text-[0.75rem]"
            href="#home"
          >
            Home
          </a>
          <a
            className="text-[0.83rem] text-white/65 no-underline transition-colors duration-150 hover:text-white focus-visible:text-white max-[600px]:text-[0.75rem]"
            href="#how-it-works"
          >
            How it works
          </a>
        </nav>

        <Link className={ctaClassName} href="/auth">
          Get started
        </Link>
      </header>

      <main className="relative z-[1]">
        <section
          className="relative isolate grid min-h-[calc(100svh-82px)] scroll-mt-[82px] place-items-center px-[clamp(20px,5vw,72px)] py-[clamp(20px,5vw,72px)] max-[600px]:min-h-[calc(100svh-112px)] max-[600px]:px-4 max-[600px]:py-6"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="w-full max-w-[768px] border border-white/15 p-2 shadow-[0_24px_100px_rgba(0,0,0,0.44)]">
            <div className="grid min-h-[min(70svh,700px)] place-items-center border border-white/10 bg-[#050507]/20 px-5 py-[clamp(28px,8vw,104px)] text-center max-[600px]:min-h-[75svh] max-[600px]:px-4">
              <div className="w-[min(100%,900px)] motion-safe:animate-hero-appear">
                <span className="mb-6 block text-[0.68rem] font-semibold tracking-[0.19em] text-[#9ce8b6]">
                  RETRIEVAL-AUGMENTED GENERATION
                </span>
                <h1
                  className="m-0 font-extrabold leading-[0.98] tracking-[-0.075em] lg:text-5xl text-4xl"
                  id="hero-title"
                >
                  Search your documents.
                  <br />
                  Get grounded answers.
                </h1>
                <p className="mx-auto mt-[clamp(18px,2.2vw,28px)] max-w-[560px] text-[clamp(0.88rem,1.5vw,1.15rem)] leading-[1.7] text-white/[0.62] [text-wrap:balance]">
                  Find relevant context in your documents and generate
                  grounded AI answers.
                </p>
                <Link
                  className="mt-7 inline-flex min-h-[52px] min-w-[154px] items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-[0.9rem] font-semibold text-white no-underline shadow-[inset_1px_1px_1px_rgba(255,255,255,0.2),inset_-1px_-1px_1px_rgba(255,255,255,0.08),0_8px_32px_rgba(0,0,0,0.2)] backdrop-blur-2xl transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 motion-reduce:transition-none"
                  href="/auth"
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          className="relative z-[1] scroll-mt-[82px] bg-[linear-gradient(180deg,rgba(5,5,7,0.18),rgba(5,5,7,0.88)_18%,rgba(5,5,7,0.92)_82%,rgba(5,5,7,0.74)),radial-gradient(ellipse_at_50%_0%,rgba(24,27,35,0.58),transparent_68%)] px-[clamp(24px,7vw,100px)] py-[clamp(96px,13vw,170px)] max-[600px]:px-[22px] max-[600px]:py-[90px]"
          id="how-it-works"
          aria-labelledby="about-title"
        >
          <div className="mx-auto w-full max-w-[1080px]">
            <p className="m-0 text-[0.68rem] font-semibold tracking-[0.19em] text-[#9ce8b6]">
              HOW RAG WORKS
            </p>
            <h2
              className="mt-[22px] text-[clamp(2.6rem,6vw,5.35rem)] font-bold leading-[1.03] tracking-[-0.07em]"
              id="about-title"
            >
              The right context
              <br />
              <span className="text-white/[0.48]">makes better answers.</span>
            </h2>
            <p className="mt-[26px] max-w-[650px] text-[clamp(0.95rem,1.5vw,1.1rem)] leading-[1.8] text-white/[0.62]">
              Retrieval-augmented generation finds relevant information in
              your knowledge base, then gives that context to a language model
              to help produce a grounded response.
            </p>
            <div className="mt-[clamp(48px,7vw,82px)] grid grid-cols-3 gap-4 max-[600px]:grid-cols-1">
              <article className="min-h-[195px] border border-white/10 bg-white/[0.03] p-[26px] backdrop-blur-[10px] max-[600px]:min-h-[165px]">
                <span className="text-[0.7rem] tracking-[0.14em] text-[#9ce8b6]">01</span>
                <h3 className="mb-2 mt-7 text-base font-semibold">Prepare your content</h3>
                <p className="m-0 text-[0.85rem] leading-[1.65] text-white/[0.55]">
                  Organize source material so it can be searched and retrieved.
                </p>
              </article>
              <article className="min-h-[195px] border border-white/10 bg-white/[0.03] p-[26px] backdrop-blur-[10px] max-[600px]:min-h-[165px]">
                <span className="text-[0.7rem] tracking-[0.14em] text-[#9ce8b6]">02</span>
                <h3 className="mb-2 mt-7 text-base font-semibold">Retrieve relevant context</h3>
                <p className="m-0 text-[0.85rem] leading-[1.65] text-white/[0.55]">
                  Find the information that best matches each question.
                </p>
              </article>
              <article className="min-h-[195px] border border-white/10 bg-white/[0.03] p-[26px] backdrop-blur-[10px] max-[600px]:min-h-[165px]">
                <span className="text-[0.7rem] tracking-[0.14em] text-[#9ce8b6]">03</span>
                <h3 className="mb-2 mt-7 text-base font-semibold">Generate a response</h3>
                <p className="m-0 text-[0.85rem] leading-[1.65] text-white/[0.55]">
                  Pass the retrieved context to a model for a grounded answer.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="relative z-[1] border-t border-white/10 bg-[#050507]/90 px-[clamp(24px,7vw,100px)] pb-6 pt-[42px] max-[600px]:px-[22px] max-[600px]:pb-[22px] max-[600px]:pt-[34px]"
        id="contact"
      >
        <div className="mx-auto grid w-full max-w-[1080px] grid-cols-[1fr_auto] items-center gap-[26px] max-[600px]:gap-x-2 max-[600px]:gap-y-[22px]">
          <BrandLogo />
          <p className="-mt-[14px] ml-[39px] text-[0.84rem] text-white/[0.58] max-[600px]:ml-8 max-[600px]:text-[0.76rem]">
            Search your knowledge. Generate grounded answers.
          </p>
          <Link className={`${ctaClassName} col-start-2 row-span-2 min-h-[46px]`} href="/auth">
            Get started
          </Link>
          <span className="col-span-full border-t border-white/[0.09] pt-[22px] text-[0.72rem] text-white/[0.42]">
            RAG Workspace
          </span>
        </div>
      </footer>
    </div>
  );
}
