import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Code2, Github, Instagram, Linkedin, ShieldCheck, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

function Index() {
  const navigate = useNavigate();

  const handleAccessSystem = () => {
    navigate({ to: "/login" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="MonteSquad"
              className="h-9 w-9 rounded-lg object-contain"
            />
            <span className="text-lg font-semibold tracking-tight">
              MonteSquad
            </span>
          </div>

          <Button
            onClick={handleAccessSystem}
            size="sm"
            className="gap-2"
          >
            Acessar Sistema
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-center">
        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3.5 py-1 text-xs font-medium text-muted-foreground mb-6">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Plataforma de Gestão de Squads e Projetos
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Conecte talentos, gerencie{" "}
            <span className="text-primary">projetos</span> e evolua em equipe
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Organize squads, acompanhe entregas, reconheça habilidades e
            construa reputação técnica em um único ambiente colaborativo.
          </p>
        </section>

        {/* Features */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Squads Colaborativos</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Forme equipes multidisciplinares e gerencie papéis com clareza.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Projetos & Habilidades</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Vincule stacks técnicas aos projetos e destaque suas competências.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Reputação & Ranking</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Ganhe reconhecimento por contribuições e acompanhe o ranking.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">Acesso Seguro</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Autenticação integrada para proteger dados e fluxos da equipe.
              </p>
            </div>
          </div>
        </section>

        {/* Sobre & Redes Sociais */}
        <section className="border-t border-border/60 bg-muted/30 py-14">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-2xl font-bold tracking-tight">Sobre o MonteSquad</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              O MonteSquad nasceu para conectar desenvolvedores, designers e
              entusiastas de tecnologia em squads reais, promovendo aprendizado
              prático, colaboração e crescimento profissional.
            </p>

            <div className="mt-6 flex items-center justify-center gap-4">
              <a
                href="https://instagram.com/montesquad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
              <a
                href="https://github.com/MatheusVRibeiro/squad-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/company/montesquad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MonteSquad. Todos os direitos reservados.
      </footer>
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
});
