'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, 
  Calculator, 
  TrendingUp, 
  Dice5, 
  BarChart3, 
  GitBranch,
  ChevronRight,
  GraduationCap,
  Target,
  Lightbulb,
  CheckCircle2,
  FileText,
  Download
} from 'lucide-react'
import { Chapter1 } from '@/components/chapters/chapter-1'
import { Chapter2 } from '@/components/chapters/chapter-2'
import { Chapter3 } from '@/components/chapters/chapter-3'
import { Chapter4 } from '@/components/chapters/chapter-4'
import { Chapter5 } from '@/components/chapters/chapter-5'
import { Chapter6 } from '@/components/chapters/chapter-6'
import { ReviewSheet } from '@/components/review-sheet'

const chapters = [
  {
    id: 1,
    title: "Analyse Combinatoire",
    subtitle: "Arrangements, Permutations, Combinaisons",
    description: "Apprendre à compter les objets selon différentes dispositions",
    icon: Calculator,
    pages: 9,
    color: "bg-amber-500",
    topics: ["Arrangements avec/sans répétition", "Permutations", "Combinaisons", "Propriétés"]
  },
  {
    id: 2,
    title: "Théorie des Ensembles",
    subtitle: "Cardinaux et Opérations",
    description: "Manipuler les ensembles et calculer leurs cardinaux",
    icon: GitBranch,
    pages: 3,
    color: "bg-emerald-500",
    topics: ["Cardinal d'un ensemble", "Union et Intersection", "Produit cartésien"]
  },
  {
    id: 3,
    title: "Introduction aux Probabilités",
    subtitle: "Fondements et Définitions",
    description: "Comprendre les bases de la théorie des probabilités",
    icon: Dice5,
    pages: 6,
    color: "bg-blue-500",
    topics: ["Épreuve aléatoire", "Tribu et Événements", "Probabilité", "Cas fini"]
  },
  {
    id: 4,
    title: "Conditionnement et Indépendance",
    subtitle: "Probabilités Conditionnelles",
    description: "Calculer des probabilités avec des informations supplémentaires",
    icon: TrendingUp,
    pages: 5,
    color: "bg-purple-500",
    topics: ["Probabilité conditionnelle", "Théorème de Bayes", "Indépendance"]
  },
  {
    id: 5,
    title: "Variables Aléatoires",
    subtitle: "Discrètes et Continues",
    description: "Étudier les variables aléatoires et leurs propriétés",
    icon: BarChart3,
    pages: 6,
    color: "bg-rose-500",
    topics: ["V.A. discrètes", "V.A. continues", "Espérance", "Variance"]
  },
  {
    id: 6,
    title: "Lois Usuelles",
    subtitle: "Distributions Classiques",
    description: "Maîtriser les lois de probabilité courantes",
    icon: BookOpen,
    pages: 6,
    color: "bg-cyan-500",
    topics: ["Bernoulli", "Binomiale", "Poisson", "Normale", "Exponentielle"]
  }
]

export default function Home() {
  const [currentChapter, setCurrentChapter] = useState<number | null>(null)
  const [showReviewSheet, setShowReviewSheet] = useState(false)
  const [completedPages, setCompletedPages] = useState<Record<number, number[]>>({})

  const markPageCompleted = (chapterId: number, pageIndex: number) => {
    setCompletedPages(prev => ({
      ...prev,
      [chapterId]: [...new Set([...(prev[chapterId] || []), pageIndex])]
    }))
  }

  const getChapterProgress = (chapterId: number, totalPages: number) => {
    const completed = completedPages[chapterId]?.length || 0
    return Math.round((completed / totalPages) * 100)
  }

  // Show Review Sheet
  if (showReviewSheet) {
    return <ReviewSheet onBack={() => setShowReviewSheet(false)} />
  }

  // Show Chapter Content
  if (currentChapter !== null) {
    const chapterComponents: Record<number, React.ReactNode> = {
      1: <Chapter1 onBack={() => setCurrentChapter(null)} onPageComplete={(idx) => markPageCompleted(1, idx)} completedPages={completedPages[1] || []} />,
      2: <Chapter2 onBack={() => setCurrentChapter(null)} onPageComplete={(idx) => markPageCompleted(2, idx)} completedPages={completedPages[2] || []} />,
      3: <Chapter3 onBack={() => setCurrentChapter(null)} onPageComplete={(idx) => markPageCompleted(3, idx)} completedPages={completedPages[3] || []} />,
      4: <Chapter4 onBack={() => setCurrentChapter(null)} onPageComplete={(idx) => markPageCompleted(4, idx)} completedPages={completedPages[4] || []} />,
      5: <Chapter5 onBack={() => setCurrentChapter(null)} onPageComplete={(idx) => markPageCompleted(5, idx)} completedPages={completedPages[5] || []} />,
      6: <Chapter6 onBack={() => setCurrentChapter(null)} onPageComplete={(idx) => markPageCompleted(6, idx)} completedPages={completedPages[6] || []} />,
    }
    return chapterComponents[currentChapter] || null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Les Probabilités</h1>
                <p className="text-slate-600">ENSA 2ème année - Cours Complet</p>
              </div>
            </div>
            <Button 
              onClick={() => setShowReviewSheet(true)}
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white shadow-lg"
            >
              <FileText className="w-5 h-5 mr-2" />
              Fiche de Révision
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 py-8">
        {/* Review Sheet Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl p-6 mb-8 text-white shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-start gap-4">
              <FileText className="w-10 h-10 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-bold mb-2">📋 Fiche de Révision Complète</h2>
                <p className="text-purple-100">
                  Toutes les formules essentielles réunies sur une seule page. Parfait pour réviser avant l'examen !
                </p>
              </div>
            </div>
            <Button 
              size="lg"
              onClick={() => setShowReviewSheet(true)}
              className="bg-white text-purple-700 hover:bg-purple-50"
            >
              <Download className="w-5 h-5 mr-2" />
              Accéder à la Fiche
            </Button>
          </div>
        </div>

        {/* Introduction Banner */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 mb-8 text-white shadow-xl">
          <div className="flex items-start gap-4">
            <Target className="w-10 h-10 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold mb-2">Objectif : Maîtriser les Probabilités</h2>
              <p className="text-amber-100">
                Ce cours vous guide page par page à travers tous les concepts de probabilités. 
                Chaque section contient des explications détaillées, des exemples concrets et des exercices pratiques.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Lightbulb className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Explications</h3>
              <p className="text-sm text-slate-600">Mot par mot</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Exemples</h3>
              <p className="text-sm text-slate-600">Applications pratiques</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Exercices</h3>
              <p className="text-sm text-slate-600">Avec corrigés</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border">
            <div className="p-2 bg-purple-100 rounded-lg">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Formules</h3>
              <p className="text-sm text-slate-600">Style LaTeX</p>
            </div>
          </div>
        </div>

        {/* Chapters Grid */}
        <h2 className="text-xl font-bold text-slate-800 mb-4">Chapitres du Cours</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter) => {
            const Icon = chapter.icon
            const progress = getChapterProgress(chapter.id, chapter.pages)
            return (
              <Card 
                key={chapter.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 hover:border-amber-300"
                onClick={() => setCurrentChapter(chapter.id)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-xl ${chapter.color} shadow-md`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {progress > 0 && (
                      <Badge variant={progress === 100 ? "default" : "secondary"} className="text-xs">
                        {progress}%
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg mt-3">{chapter.title}</CardTitle>
                  <CardDescription>{chapter.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 mb-3">{chapter.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {chapter.topics.map((topic, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Progression</span>
                      <span>{chapter.pages} pages</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600">
                    Commencer <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Overall Progress */}
        <div className="mt-8 bg-white rounded-xl p-6 border shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">Progression Globale</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-3xl font-bold text-amber-600">{Object.values(completedPages).flat().length}</div>
              <div className="text-sm text-slate-600">Pages Complétées</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-3xl font-bold text-emerald-600">{chapters.reduce((acc, c) => acc + c.pages, 0)}</div>
              <div className="text-sm text-slate-600">Pages Total</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">
                {Math.round((Object.values(completedPages).flat().length / chapters.reduce((acc, c) => acc + c.pages, 0)) * 100) || 0}%
              </div>
              <div className="text-sm text-slate-600">Progression</div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">{Object.keys(completedPages).length}</div>
              <div className="text-sm text-slate-600">Chapitres Entamés</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-600">
          Cours de Probabilités - ENSA Agadir - Prof. Ghizlane Lakhnati - 2019-2020
        </div>
      </footer>
    </div>
  )
}
