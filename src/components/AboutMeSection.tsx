import { useState } from "react";
import { ChevronDown } from "lucide-react";
import purpleDragon from "@/assets/purple-dragon.png";
import purpleDragonBig from "@/assets/purple-dragon-big.png";

const skillsText = [
  "Logical thinking",
  "Analytical problem solving",
  "Experience with HTML, CSS, JS, and C# programming",
  "Working with APIs and integrations",
  "AI-assisted development, AI tools, and integrating AI capabilities into projects",
];

const expText = [
  "Work on school and personal programming projects focused on web development and backend development",
  "Internship or self-study through online courses and tutorials",
];

const eduText = [
  "Currently studying at the Faculty of Electronic Engineering, University of Niš",
  "Completed secondary technical school (electrical engineering) in Serbia",
  "Completed a 2-week Erasmus+ program focused on 3D modeling and 3D programming",
  "Continuous learning through online courses and self-study",
];

const cards = [
  { title: "Skills", eyebrow: "What I bring", items: skillsText },
  { title: "Experience", eyebrow: "How I learn", items: expText },
  { title: "Education", eyebrow: "Currently studying", items: eduText },
];

const AboutMeSection = () => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  return (
    <section id="about" className="scroll-mt-20 bg-background px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">A bit about me</p>
          <h2 className="text-4xl font-bold text-foreground sm:text-5xl">
            Curious by nature.<br className="hidden sm:block" /> Developer by choice.
          </h2>
        </div>

        <div className="grid items-stretch gap-8 xl:grid-cols-[0.8fr_2fr]">
          <div className="relative hidden h-[32rem] w-full self-start overflow-hidden rounded-3xl bg-muted xl:block">
            <img
              src={purpleDragonBig}
              alt="Purple dragon illustration representing Dimitrije"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-6 pt-24">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/80">Dimitrije Stamenković</p>
            </div>
          </div>

          <div>
            <div className="mb-8 flex items-center gap-5 xl:hidden">
              <img
                src={purpleDragon}
                alt="Purple dragon illustration representing Dimitrije"
                loading="lazy"
                className="h-20 w-20 rounded-2xl border border-border object-cover"
              />
              <p className="text-sm leading-6 text-muted-foreground">
                A curious developer who enjoys building, learning, and figuring out how things work.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {cards.map((card, index) => {
                const isExpanded = expandedCards[card.title] ?? false;
                const contentId = `about-${card.title.toLowerCase()}`;

                return (
                <div
                  key={card.title}
                  className={`rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5 ${
                    index === 2 ? "md:col-span-2" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={contentId}
                    onClick={() =>
                      setExpandedCards((current) => ({
                        ...current,
                        [card.title]: !current[card.title],
                      }))
                    }
                    className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                  >
                    <span>
                      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-primary">{card.eyebrow}</span>
                      <span className="block text-xl font-semibold text-foreground">{card.title}</span>
                      {card.title === "Education" && (
                        <span className="mt-1 block text-sm text-muted-foreground">
                          Faculty of Electronic Engineering, University of Niš
                        </span>
                      )}
                    </span>
                    <ChevronDown className={`mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                  </button>
                  <ul
                    id={contentId}
                    hidden={!isExpanded}
                    className="mt-5 space-y-3 border-t border-border pt-5"
                  >
                    {card.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
