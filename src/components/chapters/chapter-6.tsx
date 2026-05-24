'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil } from 'lucide-react'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'

interface Chapter6Props {
  onBack: () => void
  onPageComplete: (pageIndex: number) => void
  completedPages: number[]
}

const pages = [
  { id: 0, title: "Loi de Bernoulli", subtitle: "Page 53 du cours" },
  { id: 1, title: "Loi Binomiale", subtitle: "Page 54 du cours" },
  { id: 2, title: "Loi Géométrique", subtitle: "Page 55 du cours" },
  { id: 3, title: "Loi de Poisson", subtitle: "Pages 56-57 du cours" },
  { id: 4, title: "Loi Exponentielle", subtitle: "Page 58 du cours" },
  { id: 5, title: "Loi Normale", subtitle: "Pages 59-62 du cours" }
]

export function Chapter6({ onBack, onPageComplete, completedPages }: Chapter6Props) {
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
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50">
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Retour aux chapitres
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-slate-800">Chapitre 6 : Lois Usuelles</h1>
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
              <Button key={page.id} variant={currentPage === idx ? "default" : completedPages.includes(idx) ? "secondary" : "outline"} size="sm" onClick={() => setCurrentPage(idx)} className={`flex-shrink-0 ${currentPage === idx ? 'bg-cyan-500 hover:bg-cyan-600' : ''}`}>
                {idx + 1}
                {completedPages.includes(idx) && <CheckCircle2 className="w-3 h-3 ml-1" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Card className="mb-6 border-2 border-cyan-200">
          <CardHeader className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl">{pages[currentPage].title}</CardTitle>
            <CardDescription className="text-cyan-100">{pages[currentPage].subtitle}</CardDescription>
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

          <Button onClick={goToNextPage} disabled={currentPage === pages.length - 1} className="bg-cyan-500 hover:bg-cyan-600">
            Page Suivante <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  )
}

// Page 0: Loi de Bernoulli
function Page0({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-cyan-200 bg-cyan-50">
            <AlertTitle className="text-cyan-800">Loi de Bernoulli B(p)</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Une variable aléatoire X suit une <strong>loi de Bernoulli</strong> si elle ne prend que les valeurs 1 (succès) et 0 (échec) avec les probabilités respectives p et q = 1−p.
              </p>
              <div className="bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-4">
                <p className="text-center font-mono">X ~ B(p) : P(X=1) = p, P(X=0) = 1−p</p>
              </div>
              <div className="grid md:grid-cols-3 gap-4 bg-slate-50 rounded-lg p-4 border">
                <div className="text-center">
                  <p className="text-sm text-slate-600">Espérance</p>
                  <p className="font-mono text-lg"><strong>E(X) = p</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Variance</p>
                  <p className="font-mono text-lg"><strong>V(X) = pq</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Écart-type</p>
                  <p className="font-mono text-lg"><strong>σ(X) = √pq</strong></p>
                </div>
              </div>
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
                Une urne contient 2 boules rouges et 3 boules vertes. On tire une boule.
                X = nombre de boules rouges tirées.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>P(X=1) = 2/5 = p (tirer une rouge)</p>
                <p>P(X=0) = 3/5 = q (tirer une verte)</p>
                <p className="mt-2 font-semibold">X ~ B(2/5)</p>
                <p className="mt-2">E(X) = 0.4, V(X) = 0.4×0.6 = 0.24</p>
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
              <p className="font-medium">On tire une carte d'un jeu de 32. X = 1 si c'est un As, 0 sinon. Donner E(X) et V(X).</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex6_0')}>
                {showSolution?.ex6_0 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex6_0 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">p = P(As) = 4/32 = 1/8</p>
                  <p className="mt-1"><strong>E(X) = 1/8 = 0.125</strong></p>
                  <p><strong>V(X) = (1/8)(7/8) = 7/64 ≈ 0.109</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Page 1: Loi Binomiale
function Page1({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-cyan-200 bg-cyan-50">
            <AlertTitle className="text-cyan-800">Loi Binomiale B(n, p)</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                X suit une loi binomiale si elle compte le nombre de succès parmi n épreuves de Bernoulli indépendantes.
              </p>
              <div className="bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-4">
                <p className="text-center font-mono">X ~ B(n, p) : P(X=k) = C<sub>n</sub><sup>k</sup> p<sup>k</sup> (1−p)<sup>n−k</sup></p>
              </div>
              <div className="grid md:grid-cols-3 gap-4 bg-slate-50 rounded-lg p-4 border">
                <div className="text-center">
                  <p className="text-sm text-slate-600">Espérance</p>
                  <p className="font-mono text-lg"><strong>E(X) = np</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Variance</p>
                  <p className="font-mono text-lg"><strong>V(X) = npq</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Écart-type</p>
                  <p className="font-mono text-lg"><strong>σ(X) = √npq</strong></p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                On lance une pièce n fois. X = nombre de piles obtenus.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>Si p = P(Pile), alors X ~ B(n, p)</p>
                <p className="mt-2">Pour n=5, p=0.5 : P(X=3) = C<sub>5</sub><sup>3</sup> (0.5)³ (0.5)² = 10 × 0.03125 = 0.3125</p>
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
              <p className="font-medium">Un test a 10 questions QCM avec 4 choix. En répondant au hasard, quelle est la probabilité d'avoir exactement 3 bonnes réponses ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex6_1')}>
                {showSolution?.ex6_1 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex6_1 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">X ~ B(10, 0.25)</p>
                  <p className="mt-1"><strong>P(X=3) = C₁₀³ (0.25)³ (0.75)⁷ ≈ 0.25</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Page 2: Loi Géométrique
function Page2({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-cyan-200 bg-cyan-50">
            <AlertTitle className="text-cyan-800">Loi Géométrique G(p)</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                X suit une loi géométrique si elle représente le nombre d'essais pour obtenir le premier succès.
              </p>
              <div className="bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-4">
                <p className="text-center font-mono">X ~ G(p) : P(X=n) = q<sup>n−1</sup> × p</p>
                <p className="text-sm text-center mt-2 text-slate-600">(n−1 échecs puis 1 succès)</p>
              </div>
              <div className="grid md:grid-cols-3 gap-4 bg-slate-50 rounded-lg p-4 border">
                <div className="text-center">
                  <p className="text-sm text-slate-600">Espérance</p>
                  <p className="font-mono text-lg"><strong>E(X) = 1/p</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Variance</p>
                  <p className="font-mono text-lg"><strong>V(X) = q/p²</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Écart-type</p>
                  <p className="font-mono text-lg"><strong>σ(X) = √q/p</strong></p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                On lance une pièce jusqu'à obtenir Pile. X = nombre de lancers nécessaires.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>Si p = P(Pile) = 0.5, alors X ~ G(0.5)</p>
                <p className="mt-2">E(X) = 1/0.5 = 2 lancers en moyenne</p>
                <p className="mt-1">P(X=1) = 0.5, P(X=2) = 0.25, P(X=3) = 0.125...</p>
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
              <p className="font-medium">On tire des cartes avec remise jusqu'à obtenir un As. Quelle est la probabilité d'en avoir besoin de 5 tirages ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex6_2')}>
                {showSolution?.ex6_2 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex6_2 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">p = 4/32 = 1/8</p>
                  <p className="mt-1"><strong>P(X=5) = (7/8)⁴ × (1/8) ≈ 0.073</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Page 3: Loi de Poisson
function Page3({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-cyan-200 bg-cyan-50">
            <AlertTitle className="text-cyan-800">Loi de Poisson P(λ)</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                La loi de Poisson modélise les <strong>fils d'attente</strong> et les événements rares.
              </p>
              <div className="bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-4">
                <p className="text-center font-mono">X ~ P(λ) : P(X=k) = e<sup>−λ</sup> × λ<sup>k</sup> / k!</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800"><strong>Applications :</strong></p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-amber-900">
                  <li>Arrivée de clients à un guichet</li>
                  <li>Apparitions de pannes d'un réseau</li>
                  <li>Arrivée de malades aux urgences</li>
                </ul>
              </div>
              <div className="grid md:grid-cols-3 gap-4 bg-slate-50 rounded-lg p-4 border">
                <div className="text-center">
                  <p className="text-sm text-slate-600">Espérance</p>
                  <p className="font-mono text-lg"><strong>E(X) = λ</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Variance</p>
                  <p className="font-mono text-lg"><strong>V(X) = λ</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Écart-type</p>
                  <p className="font-mono text-lg"><strong>σ(X) = √λ</strong></p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 57)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                La demande hebdomadaire d'un produit suit P(5). Calculer P(demande &gt; 10).
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>P(X &gt; 10) = 1 − P(X ≤ 10)</p>
                <p className="mt-2">P(X ≤ 10) = Σ<sub>k=0</sub><sup>10</sup> e<sup>−5</sup> × 5<sup>k</sup> / k!</p>
                <p className="mt-1"><strong>≈ 1 − 0.986 = 0.014</strong></p>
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
              <p className="font-medium">En moyenne 3 appels par heure. Calculer P(X=0) (aucun appel en une heure).</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex6_3')}>
                {showSolution?.ex6_3 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex6_3 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>P(X=0) = e<sup>−3</sup> ≈ 0.05 (5%)</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Page 4: Loi Exponentielle
function Page4({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-cyan-200 bg-cyan-50">
            <AlertTitle className="text-cyan-800">Loi Exponentielle E(α)</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                La loi exponentielle décrit le <strong>temps d'attente</strong> pour la réalisation d'un événement.
              </p>
              <div className="bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-4">
                <p className="text-center font-mono">X ~ E(α) : f(x) = αe<sup>−αx</sup> pour x ≥ 0</p>
              </div>
              <div className="grid md:grid-cols-2 gap-4 bg-slate-50 rounded-lg p-4 border">
                <div className="text-center">
                  <p className="text-sm text-slate-600">Espérance</p>
                  <p className="font-mono text-lg"><strong>E(X) = 1/α</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Variance</p>
                  <p className="font-mono text-lg"><strong>V(X) = 1/α²</strong></p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Durée de vie d'un équipement : α = taux de panne.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>Si E(X) = 1000 heures, alors α = 1/1000</p>
                <p className="mt-2">P(X &gt; t) = e<sup>−αt</sup></p>
                <p className="mt-1">P(X &gt; 500) = e<sup>−0.5</sup> ≈ 0.607</p>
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
              <p className="font-medium">Le temps d'attente moyen à un guichet est de 10 min. Calculer P(X &gt; 20 min).</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex6_4')}>
                {showSolution?.ex6_4 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex6_4 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">α = 1/10 = 0.1</p>
                  <p className="mt-1"><strong>P(X &gt; 20) = e<sup>−2</sup> ≈ 0.135 (13.5%)</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Page 5: Loi Normale
function Page5({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-cyan-200 bg-cyan-50">
            <AlertTitle className="text-cyan-800">Loi Normale N(m, σ)</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                La loi normale est la plus importante en statistiques. Sa densité est une "courbe en cloche".
              </p>
              <div className="bg-gradient-to-r from-cyan-100 to-teal-100 rounded-lg p-4">
                <p className="text-center font-mono text-sm">X ~ N(m, σ) : f(x) = (1/σ√2π) × e<sup>−(x−m)²/2σ²</sup></p>
              </div>
              <div className="grid md:grid-cols-3 gap-4 bg-slate-50 rounded-lg p-4 border">
                <div className="text-center">
                  <p className="text-sm text-slate-600">Espérance</p>
                  <p className="font-mono text-lg"><strong>E(X) = m</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Variance</p>
                  <p className="font-mono text-lg"><strong>V(X) = σ²</strong></p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600">Écart-type</p>
                  <p className="font-mono text-lg"><strong>σ(X) = σ</strong></p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-base text-amber-800">Loi Normale Centrée Réduite N(0,1)</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-amber-900">
                Si X ~ N(m, σ), alors T = (X − m)/σ ~ N(0, 1)
              </p>
              <p className="text-amber-800 text-sm mt-2">
                On utilise la table de N(0,1) pour calculer les probabilités.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                X ~ N(100, 15). Calculer P(X &gt; 130).
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>T = (130 − 100)/15 = 2</p>
                <p className="mt-2">P(X &gt; 130) = P(T &gt; 2)</p>
                <p className="mt-1">D'après la table : P(T ≤ 2) ≈ 0.977</p>
                <p className="mt-1"><strong>P(T &gt; 2) = 1 − 0.977 = 0.023 (2.3%)</strong></p>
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
              <p className="font-medium">Taille moyenne 170cm, écart-type 10cm. Quelle proportion mesure plus de 190cm ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex6_5')}>
                {showSolution?.ex6_5 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex6_5 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">T = (190 − 170)/10 = 2</p>
                  <p className="mt-1"><strong>P(X &gt; 190) = P(T &gt; 2) ≈ 2.3%</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
