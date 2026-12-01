import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, ExternalLink, Lightbulb, RefreshCw, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ApplicationForm } from "@/components/projects/ApplicationForm";
import { fetchRecomendacoes, type RecomendacaoProjeto } from "@/services/matching";
import { fetchProjectDetail } from "@/services/projectDetail";

/** Rótulos pt-BR para as chaves de fator conhecidas do backend. */
const FATOR_LABELS: Record<string, string> = {
  habilidades: "Habilidades",
  funcao: "Função",
  nivel: "Nível",
  disponibilidade: "Disponibilidade",
  outras: "Outros",
};

function compatibilidade(rec: RecomendacaoProjeto): number {
  return Math.min(100, Math.max(0, rec.score));
}

/** Lista legível de fatores: usa explicacao[] quando vier; senão deriva de fatores. */
function itensExplicacao(rec: RecomendacaoProjeto): string[] {
  const explicacoes = rec.explicacao ?? [];
  if (explicacoes.length > 0) return explicacoes;
  return Object.entries(rec.fatores ?? {}).map(([chave, fator]) => {
    const label = fator?.label ?? FATOR_LABELS[chave] ?? chave;
    return fator?.percentual != null ? `${label} ${Math.round(fator.percentual)}%` : label;
  });
}

function RecomendacaoCard({
  rec,
  onSelect,
}: {
  rec: RecomendacaoProjeto;
  onSelect: (rec: RecomendacaoProjeto) => void;
}) {
  const score = compatibilidade(rec);
  const itens = itensExplicacao(rec);

  return (
    <article className="flex h-full flex-col gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-sm transition-colors hover:border-primary/40 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelect(rec)}
          className="min-w-0 cursor-pointer text-left text-sm font-bold text-foreground/90 transition-colors hover:text-primary"
        >
          <span className="line-clamp-2">{rec.titulo}</span>
        </button>
        <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
          {Math.round(score)}%
        </span>
      </div>

      {rec.descricao && (
        <p className="line-clamp-2 text-xs text-muted-foreground">{rec.descricao}</p>
      )}

      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <span>Compatibilidade</span>
          <span className="font-semibold text-foreground/80">{Math.round(score)}%</span>
        </div>
        <Progress value={score} className="h-1.5" />
      </div>

      {rec.tecnologias && rec.tecnologias.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {rec.tecnologias.map((t) => (
            <Badge key={t} variant="secondary" className="text-[10px] font-medium">
              {t}
            </Badge>
          ))}
        </div>
      )}

      {itens.length > 0 && (
        <ul className="mt-auto space-y-1 border-t border-border/20 pt-2">
          {itens.slice(0, 4).map((item, i) => (
            <li
              key={`${item}-${i}`}
              className="flex items-start gap-1.5 text-[11px] text-muted-foreground"
            >
              <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function RecomendacaoDetailModal({
  rec,
  open,
  onOpenChange,
}: {
  rec: RecomendacaoProjeto | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const queryClient = useQueryClient();
  const projectId = rec ? String(rec.projetoId) : "";

  const detailQuery = useQuery({
    queryKey: ["project", projectId],
    queryFn: () => fetchProjectDetail(projectId),
    enabled: open && Boolean(projectId),
  });

  if (!rec) return null;

  const score = compatibilidade(rec);
  const itens = itensExplicacao(rec);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-border/60 bg-card p-6 sm:max-w-lg">
        <DialogHeader className="space-y-2">
          <div className="flex items-start justify-between gap-3 pr-6">
            <DialogTitle className="text-lg font-bold leading-snug text-foreground">
              {rec.titulo}
            </DialogTitle>
            <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
              {Math.round(score)}% compatível
            </span>
          </div>
          {rec.descricao && (
            <DialogDescription className="text-xs leading-relaxed text-muted-foreground">
              {rec.descricao}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5 rounded-xl border border-border/60 bg-muted/20 p-3.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">Compatibilidade com seu perfil</span>
              <span className="font-semibold text-foreground">{Math.round(score)}%</span>
            </div>
            <Progress value={score} className="h-2" />

            {rec.tecnologias && rec.tecnologias.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {rec.tecnologias.map((t) => (
                  <Badge key={t} variant="secondary" className="text-[11px] font-medium">
                    {t}
                  </Badge>
                ))}
              </div>
            )}

            {itens.length > 0 && (
              <ul className="mt-2 space-y-1.5 border-t border-border/40 pt-2.5">
                {itens.map((item, i) => (
                  <li
                    key={`${item}-${i}`}
                    className="flex items-start gap-2 text-xs text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-3 border-t border-border/50 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">Candidatar-se ao Squad</h3>
              <Button asChild variant="ghost" size="sm" className="h-7 rounded-lg px-2 text-xs">
                <Link
                  to="/projetos/$id"
                  params={{ id: projectId }}
                  onClick={() => onOpenChange(false)}
                >
                  Ver página completa
                  <ExternalLink className="ml-1.5 h-3 w-3" />
                </Link>
              </Button>
            </div>

            {detailQuery.isLoading ? (
              <div className="space-y-2 py-2">
                <Skeleton className="h-9 w-full rounded-xl" />
                <Skeleton className="h-20 w-full rounded-xl" />
              </div>
            ) : (
              <ApplicationForm
                projectId={projectId}
                projectName={rec.titulo}
                vagas={detailQuery.data?.vagas ?? []}
                onSubmitted={() => {
                  queryClient.invalidateQueries({ queryKey: ["project", projectId] });
                  queryClient.invalidateQueries({ queryKey: ["matching-recomendacoes"] });
                  onOpenChange(false);
                }}
              />
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Recomendados para você (ETAPA 16) — projetos com maior compatibilidade com o
 * perfil técnico do desenvolvedor autenticado (GET /matching/projetos).
 */
export function RecomendadosParaVoce() {
  const [selectedRec, setSelectedRec] = useState<RecomendacaoProjeto | null>(null);
  const query = useQuery({
    queryKey: ["matching-recomendacoes"],
    queryFn: fetchRecomendacoes,
  });

  return (
    <section>
      <Carousel opts={{ align: "start" }} className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold tracking-tight">Recomendados para você</h2>
              <p className="text-xs text-muted-foreground">
                Projetos com maior compatibilidade com o seu perfil técnico.
              </p>
            </div>
          </div>
          {query.data && query.data.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <CarouselPrevious className="static h-7 w-7 translate-y-0 rounded-lg" />
              <CarouselNext className="static h-7 w-7 translate-y-0 rounded-lg" />
            </div>
          )}
        </div>

        {query.isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm sm:p-5"
              >
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="mt-2 h-3 w-full" />
                <Skeleton className="mt-1.5 h-3 w-4/5" />
                <Skeleton className="mt-4 h-2 w-full" />
                <div className="mt-3 flex gap-1.5">
                  <Skeleton className="h-4 w-14 rounded-full" />
                  <Skeleton className="h-4 w-14 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : query.isError ? (
          <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-4">
            <p className="text-xs text-destructive">
              {query.error instanceof Error
                ? query.error.message
                : "Não foi possível carregar suas recomendações."}
            </p>
            <button
              onClick={() => query.refetch()}
              className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-border/50 px-2.5 py-1 text-[10px] font-medium text-foreground/80 hover:bg-muted"
            >
              <RefreshCw className="h-3 w-3" /> Tentar novamente
            </button>
          </div>
        ) : !query.data || query.data.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border/60 bg-card p-8 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
              <Lightbulb className="h-6 w-6" />
            </span>
            <p className="text-sm font-medium">Complete seu perfil para receber recomendações</p>
            <p className="max-w-sm text-xs text-muted-foreground">
              Adicione suas habilidades técnicas, nível de experiência e disponibilidade para
              encontrarmos os projetos mais compatíveis com você.
            </p>
            <Link
              to="/perfil"
              className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow hover:bg-primary/80"
            >
              Completar meu perfil
            </Link>
          </div>
        ) : (
          <CarouselContent className="-ml-4">
            {query.data.map((rec, i) => (
              <CarouselItem
                key={`${rec.projetoId}-${i}`}
                className="pl-4 basis-full md:basis-1/2 xl:basis-1/3"
              >
                <RecomendacaoCard rec={rec} onSelect={setSelectedRec} />
              </CarouselItem>
            ))}
          </CarouselContent>
        )}
      </Carousel>

      <RecomendacaoDetailModal
        rec={selectedRec}
        open={Boolean(selectedRec)}
        onOpenChange={(open) => {
          if (!open) setSelectedRec(null);
        }}
      />
    </section>
  );
}
