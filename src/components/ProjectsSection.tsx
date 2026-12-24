import { ExternalLink, Github, Music2 } from "lucide-react";

const projects = [
  {
    name: "Music Impostor",
    description:
      "An interactive music-based application, built around a playful listening experience.",
    link: "https://music-impostor-website-pearl.vercel.app/",
    featured: true,
  },
  {
    name: "Fuel Calculator",
    description:
      "A simple ASP.NET Core MVC web application designed to help users track their vehicle's fuel consumption.",
    link: "https://github.com/devdimitrijes/Fuel-Calculator",
    featured: false,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-mt-20 bg-muted/45 px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">Selected work</p>
            <h2 className="text-4xl font-bold text-foreground sm:text-5xl">Things I’ve built.</h2>
          </div>
          <a
            href="https://github.com/devdimitrijes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
          >
            <Github className="h-4 w-4" /> More on GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                project.featured
                  ? "border-black bg-black text-white hover:shadow-black/15 dark:border-white/15"
                  : "border-border bg-card text-card-foreground hover:border-primary/35 hover:shadow-primary/5"
              }`}
            >
              {project.featured ? (
                <>
                  <div className="absolute -right-8 -top-10 h-48 w-48 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute -right-1 top-0 h-36 w-36 rounded-full border border-white/10" />
                  <div className="relative flex items-start justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" /> Latest project
                    </span>
                    <Music2 className="h-6 w-6 text-white/60 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                  </div>
                  <div className="relative mt-12">
                    <h3 className="text-3xl font-bold tracking-tight">{project.name}</h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-white/65">{project.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                      Visit project <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">Web application</span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <div className="mt-12">
                    <h3 className="text-2xl font-bold">{project.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      View on GitHub <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
