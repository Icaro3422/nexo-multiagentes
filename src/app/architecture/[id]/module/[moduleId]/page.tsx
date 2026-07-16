"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudyMaterial } from "@/components/StudyMaterial";
import { ThemeCheckbox } from "@/components/ThemeCheckbox";
import { getModule, getThemesByModule, getArchitecture, getQuizByModule } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";
import { Progress } from "@/components/ui/progress";

export default function ModulePage() {
  const params = useParams();
  const { id: architectureId, moduleId } = params as { id: string; moduleId: string };

  const module = getModule(moduleId);
  const themes = getThemesByModule(moduleId);
  const architecture = getArchitecture(architectureId);
  const quiz = getQuizByModule(moduleId);
  const { isLoaded, getModuleProgress, getQuizAttempt } = useProgress();
  const moduleProgress = getModuleProgress(moduleId, themes.map(theme => theme.id));
  const quizAttempt = quiz ? getQuizAttempt(quiz.id) : undefined;
  const canTakeQuiz = isLoaded && moduleProgress === 100 && Boolean(quiz);

  if (!module || !architecture) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Módulo no encontrado</h1>
          <Link href="/">
            <Button variant="outline">Volver al inicio</Button>
          </Link>
        </div>
      </main>
    );
  }

  if (!isLoaded) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-64 bg-gray-200 rounded" />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href={`/architecture/${architectureId}`}>
        <Button variant="ghost" className="mb-6 -ml-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a {architecture.name}
        </Button>
      </Link>

      <header className="mb-8 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm text-gray-500 mb-1">{architecture.name}</p>
        <h1 className="text-2xl font-bold mb-2">{module.title}</h1>
        <p className="text-gray-600">{module.description}</p>
        <div className="mt-6 max-w-xl">
          <Progress value={isLoaded ? moduleProgress : 0} showLabel />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Index/Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
              Temas
            </h3>
            <nav className="space-y-2">
              {themes.map(theme => (
                <a
                  key={theme.id}
                  href={`#${theme.id}`}
                  className="block text-sm text-gray-700 hover:text-blue-600 py-1"
                >
                  {theme.title}
                </a>
              ))}
            </nav>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="font-semibold text-slate-950">Quiz del módulo</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {canTakeQuiz
                  ? "Ya completaste los temas. Puedes validar tu aprendizaje."
                  : "Marca todos los temas como leídos para desbloquear el quiz."}
              </p>
              {quizAttempt && (
                <p className="mt-2 text-sm font-medium text-emerald-700">
                  Último score: {Math.round(quizAttempt.score * 100)}%
                </p>
              )}
              {canTakeQuiz ? (
                <Link href={`/architecture/${architectureId}/module/${moduleId}/quiz`}>
                  <Button className="mt-4 w-full">
                    Hacer quiz
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <Button className="mt-4 w-full" variant="outline" disabled>
                  <LockKeyhole className="mr-2 h-4 w-4" />
                  Quiz bloqueado
                </Button>
              )}
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-2 space-y-8">
          {themes.map(theme => (
            <section
              key={theme.id}
              id={theme.id}
              className="scroll-mt-8 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{theme.title}</h2>
                <ThemeCheckbox theme={theme} />
              </div>
              <StudyMaterial theme={theme} />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
