'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil } from 'lucide-react'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'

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
          <Alert className="border-rose-200 bg-rose-50">
            <AlertTitle className="text-rose-800">Définition</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Une <strong>variable aléatoire</strong> est une application définie de Ω dans ℝ :
              </p>
              <div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-lg p-6 text-center">
                <div className="bg-white rounded-lg p-4 text-xl font-mono border-2 border-rose-300">
                  X : ω ↦ X(ω) = x
                </div>
              </div>
              <p className="text-slate-700">
                À chaque événement élémentaire de Ω correspond un <strong>nombre réel x</strong>.
                La valeur x représente la <strong>réalisation</strong> de X.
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
                Constitution d'une fratrie de 2 enfants : Ω = {`{GG, FF, FG, GF}`}
              </p>
              <p className="text-slate-700 mt-2">
                X = nombre de filles dans la famille
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>X(GG) = 0, X(FG) = 1, X(GF) = 1, X(FF) = 2</p>
                <p className="mt-2"><strong>X(Ω) = {`{0, 1, 2}`}</strong></p>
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
                  <p className="text-emerald-800"><strong>X(Ω) = {`{2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12}`}</strong></p>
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
          <Alert className="border-rose-200 bg-rose-50">
            <AlertTitle className="text-rose-800">Variable Aléatoire Discrète</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Une variable aléatoire est <strong>discrète</strong> si elle ne prend que des valeurs isolées (discontinues).
              </p>
              <p className="text-slate-700">
                Elle est caractérisée par sa <strong>loi de probabilité</strong> P<sub>X</sub> :
              </p>
              <div className="bg-slate-50 rounded-lg p-4 border">
                <p className="font-mono text-center">
                  P(X = x<sub>i</sub>) = p<sub>i</sub>
                </p>
                <p className="text-sm text-center mt-2 text-slate-600">
                  avec Σp<sub>i</sub> = 1
                </p>
              </div>
            </CardContent>
          </Card>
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
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><strong>X(Ω) = {`{-3, -2, -1, 0, 1, 2, 3}`}</strong></p>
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
                    X(Ω) = {`{0, 1, 2, 3}`}
                  </p>
                  <p className="mt-1">P(X=0) = 1/8, P(X=1) = 3/8, P(X=2) = 3/8, P(X=3) = 1/8</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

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
          <Alert className="border-rose-200 bg-rose-50">
            <AlertTitle className="text-rose-800">Fonction de Répartition</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-lg p-6 text-center">
                <p className="text-slate-700 mb-2">F<sub>X</sub>(t) = P(X ≤ t)</p>
              </div>
              <p className="text-slate-700">
                La fonction de répartition correspond à la distribution des <strong>probabilités cumulées</strong>.
              </p>
              <div className="bg-slate-50 rounded-lg p-4 border space-y-2">
                <p><strong>Propriétés :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>F<sub>X</sub> est croissante</li>
                  <li>lim<sub>t→-∞</sub> F<sub>X</sub>(t) = 0, lim<sub>t→+∞</sub> F<sub>X</sub>(t) = 1</li>
                  <li>P(a &lt; X ≤ b) = F<sub>X</sub>(b) − F<sub>X</sub>(a)</li>
                </ul>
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
              <p className="text-slate-700">Pour X avec P(X=0)=0.25, P(X=1)=0.5, P(X=2)=0.25 :</p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>F(−0.5) = 0</p>
                <p>F(0) = 0.25</p>
                <p>F(1) = 0.75</p>
                <p>F(2) = 1</p>
                <p className="mt-2">P(0 &lt; X ≤ 2) = F(2) − F(0) = 1 − 0.25 = 0.75</p>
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
                  <p className="text-emerald-800"><strong>P(1 &lt; X ≤ 3) = F(3) − F(1) = 0.8 − 0.3 = 0.5</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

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
          <Alert className="border-rose-200 bg-rose-50">
            <AlertTitle className="text-rose-800">Variable Aléatoire Continue</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Une variable aléatoire est <strong>continue</strong> si elle peut prendre toutes les valeurs dans un intervalle donné.
              </p>
              <p className="text-slate-700">
                Pour une v.a.c, P(X = a) = 0 (probabilité nulle pour une valeur exacte).
              </p>
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800"><strong>Densité de probabilité f :</strong></p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-amber-900">
                  <li>f(x) ≥ 0 pour tout x</li>
                  <li>∫<sub>-∞</sub><sup>+∞</sup> f(x)dx = 1</li>
                </ul>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 border">
                <p className="font-mono text-center">
                  P(a ≤ X ≤ b) = ∫<sub>a</sub><sup>b</sup> f(x)dx
                </p>
              </div>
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
                  <p className="text-emerald-800"><strong>P(0.5 ≤ X ≤ 1.5) = (1.5 − 0.5) / 2 = 0.5</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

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
          <Alert className="border-rose-200 bg-rose-50">
            <AlertTitle className="text-rose-800">Espérance Mathématique</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                L'<strong>espérance</strong> d'une variable aléatoire correspond à la moyenne des valeurs possibles pondérées par leurs probabilités.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-blue-800">V.A. Discrète</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-mono text-center">E(X) = Σ p<sub>i</sub>x<sub>i</sub></p>
                  </CardContent>
                </Card>
                <Card className="bg-purple-50 border-purple-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-purple-800">V.A. Continue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-mono text-center">E(X) = ∫ t·f(t)dt</p>
                  </CardContent>
                </Card>
              </div>
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800"><strong>Propriétés :</strong></p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-amber-900">
                  <li>E(aX + b) = aE(X) + b</li>
                  <li>E(X + Y) = E(X) + E(Y)</li>
                  <li>E(c) = c</li>
                </ul>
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
              <p className="text-slate-700">X avec valeurs {`{1, 2, 3}`} et probabilités {`{0.2, 0.5, 0.3}`}</p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>E(X) = 1×0.2 + 2×0.5 + 3×0.3 = 0.2 + 1.0 + 0.9 = <strong>2.1</strong></p>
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
              <p className="font-medium">Calculer E(X) si X prend les valeurs {`{0, 1, 2}`} avec P(X=0)=0.3, P(X=1)=0.4, P(X=2)=0.3</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q5_4 || ''} onChange={(e) => setUserAnswers({...userAnswers, q5_4: e.target.value})} type="number" />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_4')}>
                {showSolution?.ex5_4 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_4 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>E(X) = 0×0.3 + 1×0.4 + 2×0.3 = 1</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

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
          <Alert className="border-rose-200 bg-rose-50">
            <AlertTitle className="text-rose-800">Variance et Écart-Type</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                La <strong>variance</strong> mesure la dispersion autour de la moyenne.
              </p>
              <div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-lg p-6 text-center">
                <div className="bg-white rounded-lg p-4 text-xl font-mono border-2 border-rose-300">
                  V(X) = E((X − E(X))²) = E(X²) − (E(X))²
                </div>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 border">
                <p className="text-center font-mono">
                  σ(X) = √V(X) <span className="text-slate-600">(écart-type)</span>
                </p>
              </div>
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800"><strong>Propriétés :</strong></p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-amber-900">
                  <li>V(aX + b) = a²V(X)</li>
                  <li>σ(aX) = |a|σ(X)</li>
                </ul>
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
              <p className="text-slate-700">X avec E(X) = 2.1, E(X²) = 4.9</p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>V(X) = E(X²) − (E(X))² = 4.9 − 2.1² = 4.9 − 4.41 = <strong>0.49</strong></p>
                <p className="mt-2">σ(X) = √0.49 = <strong>0.7</strong></p>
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
              <p className="font-medium">Si E(X) = 3 et E(X²) = 11, calculer V(X) et σ(X).</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex5_5')}>
                {showSolution?.ex5_5 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex5_5 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>V(X) = 11 − 9 = 2</strong></p>
                  <p className="mt-1"><strong>σ(X) = √2 ≈ 1.414</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
