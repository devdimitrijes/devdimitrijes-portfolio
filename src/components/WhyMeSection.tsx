import whyMeBgLight from "@/assets/why-me-bg-light.jpg";
import whyMeBgDark from "@/assets/why-me-bg-dark.jpg";

interface WhyMeSectionProps {
  isDark: boolean;
}

const WhyMeSection = ({ isDark }: WhyMeSectionProps) => {
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden px-6 pb-16 pt-28 sm:px-10 lg:min-h-[90vh]"
      style={{
        backgroundImage: `url(${isDark ? whyMeBgDark : whyMeBgLight})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/45 dark:from-background dark:via-background/85 dark:to-background/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/15" />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/65 px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Developer · lifelong learner
          </p>
          <h1 className="mb-7 text-5xl font-bold leading-[1.04] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
            Building for the{" "}
            <span className="text-primary">web,</span>
            <br className="hidden sm:block" /> learning as I go.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg md:text-xl">
            I’m Dimitrije, a developer who enjoys creating thoughtful web
            experiences, solving practical problems, and exploring what’s next
            in technology.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#about"
              className="rounded-full border border-border bg-background/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-card"
            >
              A little about me
            </a>
          </div>
          <p className="mt-12 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            React · TypeScript · APIs · C#
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyMeSection;
