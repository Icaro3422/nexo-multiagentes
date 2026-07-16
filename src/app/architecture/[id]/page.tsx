"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole } from "lucide-react";
import { getArchitecture, getModulesByArchitecture, getQuizByModule, getThemesByModule } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function ArchitecturePage() {
  const params = useParams();
  const { id } = params as { id: string };
  const architecture = getArchitecture(id);
  const modules = getModulesByArchitecture(id);
  const { getModuleProgress, getQuizAttempt, isLoaded } = useProgress();

  if (!architecture) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-950">Arquitectura no encontrada</h1>
        <Link href="/">
          <Button variant="outline" className="mt-4">Volver al inicio</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/">
        <Button variant="ghost" className="mb-6 -ml-2">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a arquitecturas
        </Button>
      </Link>

      <header className="mb-8 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <span className="mb-4 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
          Ruta de aprendizaje
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950">{architecture.name}</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-600">{architecture.description}</p>
      </header>

      <section className="space-y-4">
        {modules.map((module, index) => {
          const themes = getThemesByModule(module.id);
          const quiz = getQuizByModule(module.id);
          const progress = getModuleProgress(module.id, themes.map(theme => theme.id));
          const attempt = quiz ? getQuizAttempt(quiz.id) : undefined;
          const quizPassed = attempt?.passed === true;

          return (
            <Card key={module.id} className="overflow-hidden">
              <CardHeader className="border-b border-slate-100 bg-slate-50/60">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="mb-1 text-sm font-medium text-blue-700">Módulo {index + 1}</p>
                    <CardTitle>{module.title}</CardTitle>
                    <CardDescription className="mt-2">{module.description}</CardDescription>
                  </div>
                  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${quizPassed ? "bg-emerald-100 text-emerald-700" : progress === 100 ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
                    {quizPassed ? <CheckCircle2 className="h-4 w-4" /> : progress === 100 ? <LockKeyhole className="h-4 w-4" /> : null}
                    {quizPassed ? "Quiz aprobado" : progress === 100 ? "Quiz listo" : `${progress}% leído`}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-5">
                <Progress value={isLoaded ? progress : 0} showLabel />
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {themes.map(theme => (
                    <div key={theme.id} className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                      {theme.title}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/architecture/${id}/module/${module.id}`}>
                    <Button>
                      {progress > 0 ? "Continuar módulo" : "Comenzar módulo"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  {progress === 100 && quiz && (
                    <Link href={`/architecture/${id}/module/${module.id}/quiz`}>
                      <Button variant="outline">Hacer quiz</Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>
    </main>
  );
}
