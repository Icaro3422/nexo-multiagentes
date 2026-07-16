"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Network } from "lucide-react";
import { getArchitectures, getModulesByArchitecture, getThemesByModule } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const complexityLabel = {
  easy: "Inicial",
  medium: "Intermedio",
  hard: "Avanzado"
};

const complexityClass = {
  easy: "bg-emerald-100 text-emerald-700",
  medium: "bg-amber-100 text-amber-700",
  hard: "bg-red-100 text-red-700"
};

export default function HomePage() {
  const architectures = getArchitectures();
  const { getModuleProgress, isLoaded } = useProgress();

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative mb-8 overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-xl shadow-blue-950/5">
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
              Centro de aprendizaje
            </p>
            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Nexo Multiagentes
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Aprende arquitecturas de software con módulos progresivos, material de estudio y quizzes que validan tu avance.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-slate-600">
              <span className="rounded-full border border-slate-200 bg-white px-4 py-2">4 arquitecturas</span>
              <span className="rounded-full border border-slate-200 bg-white px-4 py-2">8 módulos</span>
              <span className="rounded-full border border-slate-200 bg-white px-4 py-2">Progreso local</span>
            </div>
          </div>
          <div className="rounded-3xl bg-slate-950 p-5 text-white shadow-2xl shadow-slate-950/20">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-blue-500/20 p-3">
                <BookOpen className="h-8 w-8 text-blue-300" />
              </div>
              <div>
                <p className="text-sm text-slate-300">Demo activo</p>
                <p className="text-2xl font-bold">Clean Architecture</p>
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <Network className="mb-3 h-5 w-5 text-emerald-300" />
              <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-300">
                <span className="rounded-lg bg-white/10 py-2">Dominio</span>
                <span className="rounded-lg bg-white/10 py-2">Módulos</span>
                <span className="rounded-lg bg-white/10 py-2">Quiz</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Marca temas como leídos, desbloquea el quiz y revisa tu score al finalizar.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">Arquitecturas</h2>
            <p className="text-slate-500">Elige una ruta para empezar o continuar tu progreso.</p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {architectures.map(architecture => {
            const modules = getModulesByArchitecture(architecture.id);
            const moduleProgress = modules.map(module =>
              getModuleProgress(module.id, getThemesByModule(module.id).map(theme => theme.id))
            );
            const progress = moduleProgress.length
              ? Math.round(moduleProgress.reduce((sum, value) => sum + value, 0) / moduleProgress.length)
              : 0;

            return (
              <Link key={architecture.id} href={`/architecture/${architecture.id}`} className="group block">
                <Card className="h-full overflow-hidden transition-all duration-200 group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:shadow-xl group-hover:shadow-blue-950/10">
                  <div className="h-2 bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400" />
                  <CardHeader>
                    <div className="mb-4 flex items-center justify-between">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${complexityClass[architecture.complexity]}`}>
                        {complexityLabel[architecture.complexity]}
                      </span>
                      <ArrowRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
                    </div>
                    <CardTitle>{architecture.name}</CardTitle>
                    <CardDescription className="mt-2">{architecture.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3 flex items-center justify-between text-sm text-slate-500">
                      <span>{modules.length} módulos</span>
                      <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                        {progress === 100 && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                        {isLoaded ? `${progress}%` : "Cargando"}
                      </span>
                    </div>
                    <Progress value={isLoaded ? progress : 0} />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
