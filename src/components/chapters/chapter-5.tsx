'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil } from 'lucide-react'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Latex, Equation, Formula, DefinitionBox, PropertyBox, M, D } from '@/components/ui/latex'

interface Chapter5Props {
  onBack: () => void
  onPageComplete: (pageIndex: number) => void
  completedPages: number[]
}

const pages = [
  { id: 0, title: "Définition d'une Variable Aléatoire", subtitle: "Page 37 du cours" },
  { id: 1, title: "Variables Aléatoires Discrètes", subtitle: "Pages 38-39 du cours" },
  { id: 2, title: "Fonction de Répartition", subtitle: "Page 40 du cours" },
  { id: 3, title: "Variables Aléatoires Continues", subtitle: "Pages 41-43 du cours" },
  { id: 4, title: "Espérance Mathématique", subtitle: "Pages 44-45 du cours" },
  { id: 5, title: "Variance et Écart-Type", subtitle: "Pages 46-47 du cours" }
]

export function Chapter5({ onBack, onPageComplete, completedPages }: Chapter5Props) {
  const [currentPage, setCurrentPage] = useState(0)
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({})
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({})

  const toggleSolution = (key: string) => {
    setShowSolution(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const markComplete = () => {
    if (!completedPages.includes(currentPage)) {
      onPageComplete(currentPage)
    }
  }

  const goToNextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1)
      window.scrollTo(0, 0)
    }
  }

  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
      window.scrollTo(0, 0)
    }
  }

  const isPageCompleted = completedPages.includes(currentPage)

  const renderPageContent = () => {
    switch (currentPage) {
      case 0: return <Page0 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 1: return <Page1 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 2: return <Page2 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 3: return <Page3 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 4: return <Page4 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 5: return <Page5 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Retour aux chapitres
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-slate-800">Chapitre 5 : Variables Aléatoires</h1>
              <p className="text-sm text-slate-500">{pages[currentPage].subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              {isPageCompleted && <Badge className="bg-emerald-500"><CheckCircle2 className="w-3 h-3 mr-1" /> Complété</Badge>}
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {pages.map((page, idx) => (
              <Button key={page.id} variant={currentPage === idx ? "default" : completedPages.includes(idx) ? "secondary" : "outline"} size="sm" onClick={() => setCurrentPage(idx)} className={`flex-shrink-0 ${currentPage === idx ? 'bg-rose-500 hover:bg-rose-600' : ''}`}>
                {idx + 1}
                {completedPages.includes(idx) && <CheckCircle2 className="w-3 h-3 ml-1" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Card className="mb-6 border-2 border-rose-200">
          <CardHeader className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl">{pages[currentPage].title}</CardTitle>
            <CardDescription className="text-rose-100">{pages[currentPage].subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">{renderPageContent()}</CardContent>
        </Card>

        <div className="flex justify-between items-center">
          <Button variant="outline" onClick={goToPrevPage} disabled={currentPage === 0}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Page Précédente
          </Button>
          
          {!isPageCompleted && (
            <Button onClick={markComplete} className="bg-emerald-500 hover:bg-emerald-600">
              <CheckCircle2 className="w-4 h-4 mr-2" /> Marquer comme Complété
            </Button>
          )}

          <Button onClick={goToNextPage} disabled={currentPage === pages.length - 1} className="bg-rose-500 hover:bg-rose-600">
            Page Suivante <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  )
}

function Page0({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <DefinitionBox 
            title="Définition d'une Variable Aléatoire"
            formula="X : \\Omega \\rightarrow \\mathbb{R}"
            explanation="Une variable aléatoire est une application définie de Ω dans ℝ. À chaque événement élémentaire de Ω correspond un nombre réel x."
          />

          <Card className="border-slate-200">
            <CardContent className="pt-4">
              <p className="text-slate-700 text-center">
                La valeur <M>{`x`}</M> représente la <strong>réalisation</strong> de X.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Constitution d'une fratrie de 2 enfants : <M>{`\\Omega = \\{GG, FF, FG, GF\\}`}</M>
              </p>
              <p className="text-slate-700 mt-2">
                X = nombre de filles dans la famille
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><M>{`X(GG) = 0,\\ X(FG) = 1,\\ X(GF) = 1,\\ X(FF) = 2`}</M></p>
                <p className="mt-2"><strong><M>{`X(\\Omega) = \\{0, 1, 2\\}`}</M></strong></p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">On lance deux dés. Soit X = somme des deux faces. Quelles valeurs peut prendre X ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_0')}>
                {showSolution?.ex5_0 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_0 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong><M>{`X(\\Omega) = \\{2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12\\}`}</M></strong></p>
                  <p className="text-sm mt-1">La somme varie de 2 (1+1) à 12 (6+6)</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Page1({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <DefinitionBox 
            title="Variable Aléatoire Discrète"
            formula="P(X = x_i) = p_i,\\quad \\sum p_i = 1"
            explanation="Une variable aléatoire est discrète si elle ne prend que des valeurs isolées (discontinues). Elle est caractérisée par sa loi de probabilité."
          />
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Jetons</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Une boîte contient 5 jetons : -2, -1, 0, 1, 2. On tire 2 jetons.
                X = somme des deux entiers.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3 overflow-x-auto">
                <p><strong><M>{`X(\\Omega) = \\{-3, -2, -1, 0, 1, 2, 3\\}`}</M></strong></p>
                <table className="w-full mt-2 text-sm">
                  <tr className="border-b"><td className="p-1">x</td><td>-3</td><td>-2</td><td>-1</td><td>0</td><td>1</td><td>2</td><td>3</td></tr>
                  <tr><td className="p-1">P(X=x)</td><td>1/10</td><td>1/10</td><td>2/10</td><td>2/10</td><td>2/10</td><td>1/10</td><td>1/10</td></tr>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">On lance une pièce 3 fois. X = nombre de Pile. Donner la loi de X.</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_1')}>
                {showSolution?.ex5_1 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_1 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">
                    <M>{`X(\\Omega) = \\{0, 1, 2, 3\\}`}</M>
                  </p>
                  <p className="mt-1"><M>{`P(X=0) = \\frac{1}{8},\\ P(X=1) = \\frac{3}{8},\\ P(X=2) = \\frac{3}{8},\\ P(X=3) = \\frac{1}{8}`}</M></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Page2({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <DefinitionBox 
            title="Fonction de Répartition"
            formula="F_X(t) = P(X \\leq t)"
            explanation="La fonction de répartition correspond à la distribution des probabilités cumulées."
          />

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p><strong>Propriétés :</strong></p>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                <li><M>{`F_X`}</M> est croissante</li>
                <li><M>{`\\lim_{t \\to -\\infty} F_X(t) = 0,\\quad \\lim_{t \\to +\\infty} F_X(t) = 1`}</M></li>
                <li><M>{`P(a < X \\leq b) = F_X(b) - F_X(a)`}</M></li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">Pour X avec P(X=0)=0.25, P(X=1)=0.5, P(X=2)=0.25 :</p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><M>{`F(-0.5) = 0`}</M></p>
                <p><M>{`F(0) = 0.25`}</M></p>
                <p><M>{`F(1) = 0.75`}</M></p>
                <p><M>{`F(2) = 1`}</M></p>
                <p className="mt-2"><M>{`P(0 < X \\leq 2) = F(2) - F(0) = 1 - 0.25 = 0.75`}</M></p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">Si F(3) = 0.8 et F(1) = 0.3, calculer P(1 &lt; X ≤ 3).</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_2')}>
                {showSolution?.ex5_2 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_2 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong><M>{`P(1 < X \\leq 3) = F(3) - F(1) = 0.8 - 0.3 = 0.5`}</M></strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Page3({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <DefinitionBox 
            title="Variable Aléatoire Continue"
            formula="P(a \\leq X \\leq b) = \\int_a^b f(x)\\,dx"
            explanation="Une variable aléatoire est continue si elle peut prendre toutes les valeurs dans un intervalle donné. Pour une v.a.c, P(X = a) = 0."
          />

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-amber-800"><strong>Densité de probabilité f :</strong></p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><M>{`f(x) \\geq 0`}</M> pour tout x</li>
                <li><M>{`\\int_{-\\infty}^{+\\infty} f(x)\\,dx = 1`}</M></li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemples</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li>Le salaire d'un ouvrier dans une usine</li>
                <li>Le poids des bébés à la naissance</li>
                <li>Le temps d'attente à un guichet</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">Si X suit une loi uniforme sur [0, 2], quelle est P(0.5 ≤ X ≤ 1.5) ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_3')}>
                {showSolution?.ex5_3 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_3 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong><M>{`P(0.5 \\leq X \\leq 1.5) = \\frac{1.5 - 0.5}{2} = 0.5`}</M></strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Page4({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <DefinitionBox 
            title="Espérance Mathématique"
            formula="E(X) = \\sum p_i x_i"
            explanation={<>L'espérance d'une variable aléatoire correspond à la moyenne des valeurs possibles pondérées par leurs probabilités. Pour une variable continue: <M>{`E(X) = \\int t \\cdot f(t)\\,dt`}</M>.</>}
          />

          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="pt-4">
              <p className="text-amber-800"><strong>Propriétés :</strong></p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-amber-900">
                <li><M>{`E(aX + b) = aE(X) + b`}</M></li>
                <li><M>{`E(X + Y) = E(X) + E(Y)`}</M></li>
                <li><M>{`E(c) = c`}</M></li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700"><M>{`X`}</M> avec valeurs <M>{`\\{1, 2, 3\\}`}</M> et probabilités <M>{`\\{0.2, 0.5, 0.3\\}`}</M></p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><M>{`E(X) = 1 \\times 0.2 + 2 \\times 0.5 + 3 \\times 0.3 = 0.2 + 1.0 + 0.9 = 2.1`}</M></p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">Calculer E(X) si X prend les valeurs <M>{`\\{0, 1, 2\\}`}</M> avec P(X=0)=0.3, P(X=1)=0.4, P(X=2)=0.3</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q5_4 || ''} onChange={(e) => setUserAnswers({...userAnswers, q5_4: e.target.value})} type="number" />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_4')}>
                {showSolution?.ex5_4 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_4 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong><M>{`E(X) = 0 \\times 0.3 + 1 \\times 0.4 + 2 \\times 0.3 = 1`}</M></strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Page5({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <DefinitionBox 
            title="Variance et Écart-Type"
            formula="V(X) = E((X - E(X))^2) = E(X^2) - (E(X))^2"
            explanation="La variance mesure la dispersion autour de la moyenne."
          />

          <Equation>{`\sigma(X) = \sqrt{V(X)}`}</Equation>
          <p className="text-center text-sm text-slate-600 mt-1">(écart-type)</p>

          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="pt-4">
              <p className="text-amber-800"><strong>Propriétés :</strong></p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-amber-900">
                <li><M>{`V(aX + b) = a^2 V(X)`}</M></li>
                <li><M>{`\\sigma(aX) = |a| \\sigma(X)`}</M></li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700"><M>{`X`}</M> avec <M>{`E(X) = 2.1,\\ E(X^2) = 4.9`}</M></p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><M>{`V(X) = E(X^2) - (E(X))^2 = 4.9 - 2.1^2 = 4.9 - 4.41 = 0.49`}</M></p>
                <p className="mt-2"><M>{`\\sigma(X) = \\sqrt{0.49} = 0.7`}</M></p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">Si <M>{`E(X) = 3`}</M> et <M>{`E(X^2) = 11`}</M>, calculer V(X) et <M>{`\\sigma(X)`}</M>.</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_5')}>
                {showSolution?.ex5_5 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_5 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong><M>{`V(X) = 11 - 9 = 2`}</M></strong></p>
                  <p className="mt-1"><strong><M>{`\\sigma(X) = \\sqrt{2} \\approx 1.414`}</M></strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
