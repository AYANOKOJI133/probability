'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil, ChevronDown, ChevronUp } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'

interface Chapter2Props {
  onBack: () => void
  onPageComplete: (pageIndex: number) => void
  completedPages: number[]
}

const pages = [
  { id: 0, title: "Ensembles et Parties", subtitle: "Page 14 du cours" },
  { id: 1, title: "Cardinaux et Opérations", subtitle: "Page 15 du cours" },
  { id: 2, title: "Produit Cartésien", subtitle: "Page 15 du cours" }
]

export function Chapter2({ onBack, onPageComplete, completedPages }: Chapter2Props) {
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
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Retour aux chapitres
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-slate-800">Chapitre 2 : Théorie des Ensembles</h1>
              <p className="text-sm text-slate-500">{pages[currentPage].subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              {isPageCompleted && (
                <Badge className="bg-emerald-500">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> Complété
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {pages.map((page, idx) => (
              <Button
                key={page.id}
                variant={currentPage === idx ? "default" : completedPages.includes(idx) ? "secondary" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(idx)}
                className={`flex-shrink-0 ${currentPage === idx ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`}
              >
                {idx + 1}
                {completedPages.includes(idx) && <CheckCircle2 className="w-3 h-3 ml-1" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Card className="mb-6 border-2 border-emerald-200">
          <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl">{pages[currentPage].title}</CardTitle>
            <CardDescription className="text-emerald-100">{pages[currentPage].subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {renderPageContent()}
          </CardContent>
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

          <Button onClick={goToNextPage} disabled={currentPage === pages.length - 1} className="bg-emerald-500 hover:bg-emerald-600">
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
          <Alert className="border-emerald-200 bg-emerald-50">
            <AlertTitle className="text-emerald-800">Définitions Fondamentales</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <div className="space-y-3">
                <div className="bg-slate-50 rounded-lg p-4 border">
                  <h4 className="font-semibold text-slate-800">1. Ensemble de Parties P(E)</h4>
                  <p className="text-slate-700 mt-2">
                    Soit E un ensemble fini. <strong>P(E)</strong> est l'ensemble de toutes les parties (sous-ensembles) de E.
                  </p>
                  <p className="text-slate-600 text-sm mt-2">
                    Exemple : Si E = {`{a, b}`}, alors P(E) = {`{∅, {a}, {b}, {a, b}}`}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 border">
                  <h4 className="font-semibold text-slate-800">2. Cardinal d'un Ensemble</h4>
                  <p className="text-slate-700 mt-2">
                    Le <strong>cardinal</strong> de A (noté card(A) ou |A|) est le <strong>nombre d'éléments</strong> de A.
                  </p>
                  <p className="text-slate-600 text-sm mt-2">
                    Exemple : Si A = {`{1, 2, 3, 4}`}, alors card(A) = 4
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 border">
                  <h4 className="font-semibold text-slate-800">3. Complémentaire</h4>
                  <p className="text-slate-700 mt-2">
                    Le <strong>complémentaire</strong> de A dans E (noté Ā) contient tous les éléments de E qui ne sont pas dans A.
                  </p>
                  <p className="text-slate-600 text-sm mt-2">
                    Exemple : Si E = {`{1,2,3,4,5}`} et A = {`{1,2}`}, alors Ā = {`{3,4,5}`}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple Complet</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Soit E = {`{1, 2, 3}`}. Trouver P(E) et son cardinal.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><strong>P(E) = </strong>{`{∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}`}</p>
                <p className="mt-2"><strong>card(P(E)) = 8 = 2³</strong></p>
                <p className="text-sm text-slate-600 mt-2">
                  En général : <strong>card(P(E)) = 2<sup>n</sup></strong> où n = card(E)
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Soit E = {`{a, b, c, d}`}. Combien de sous-ensembles contient P(E) ?</p>
                <div className="mt-3">
                  <Input placeholder="Votre réponse" value={userAnswers?.q2_0 || ''} onChange={(e) => setUserAnswers({...userAnswers, q2_0: e.target.value})} type="number" />
                </div>
                <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex2_0')}>
                  {showSolution?.ex2_0 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex2_0 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800"><strong>Réponse :</strong> 2⁴ = <strong>16 sous-ensembles</strong></p>
                    <p className="text-sm mt-2">card(E) = 4, donc card(P(E)) = 2⁴ = 16</p>
                  </div>
                )}
              </div>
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
          <Alert className="border-emerald-200 bg-emerald-50">
            <AlertTitle className="text-emerald-800">Propriétés des Cardinaux</AlertTitle>
          </Alert>

          <div className="grid gap-3">
            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">card(Ā) = card(E) − card(A)</div>
                <p className="text-sm text-slate-600 text-center mt-2">Le complémentaire a le cardinal "restant"</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">card(A ∪ B) = card(A) + card(B) − card(A ∩ B)</div>
                <p className="text-sm text-slate-600 text-center mt-2">On soustrait l'intersection (comptée deux fois)</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">card(A ∩ B̄) = card(A) − card(A ∩ B)</div>
                <p className="text-sm text-slate-600 text-center mt-2">Éléments de A qui ne sont pas dans B</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">card(∅) = 0</div>
                <p className="text-sm text-slate-600 text-center mt-2">L'ensemble vide a 0 éléments</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple d'Application</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Dans une classe de 30 élèves : 18 font du sport, 12 font de la musique, 5 font les deux.
                Combien d'élèves ne font ni sport ni musique ?
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3 space-y-2">
                <p>Soit S = sport, M = musique</p>
                <p>card(S ∪ M) = card(S) + card(M) − card(S ∩ M) = 18 + 12 − 5 = 25</p>
                <p>Élèves ne faisant rien = 30 − 25 = <strong>5 élèves</strong></p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Dans un groupe : 15 personnes aiment le café, 12 le thé, 8 les deux. Combien de personnes au total ?</p>
                <div className="mt-3">
                  <Input placeholder="Votre réponse" value={userAnswers?.q2_1 || ''} onChange={(e) => setUserAnswers({...userAnswers, q2_1: e.target.value})} type="number" />
                </div>
                <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex2_1')}>
                  {showSolution?.ex2_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex2_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800"><strong>Réponse :</strong> 15 + 12 − 8 = <strong>19 personnes</strong></p>
                  </div>
                )}
              </div>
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
          <Alert className="border-emerald-200 bg-emerald-50">
            <AlertTitle className="text-emerald-800">Produit Cartésien</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <div className="bg-slate-50 rounded-lg p-4 border">
                <h4 className="font-semibold text-slate-800">Définition</h4>
                <p className="text-slate-700 mt-2">
                  Le <strong>produit cartésien</strong> A × B est l'ensemble de tous les couples (a, b) où a ∈ A et b ∈ B.
                </p>
              </div>

              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <h4 className="font-semibold text-amber-800">Formule du Cardinal</h4>
                <p className="font-mono text-xl text-center mt-2">
                  card(A × B) = card(A) × card(B)
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 border">
                <h4 className="font-semibold text-slate-800">Généralisation</h4>
                <p className="text-slate-700 mt-2">
                  Pour n ensembles A₁, A₂, ..., Aₙ :
                </p>
                <p className="font-mono text-center mt-2">
                  card(A₁ × A₂ × ... × Aₙ) = ∏<sub>i=1</sub><sup>n</sup> card(Aᵢ)
                </p>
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
                Soit A = {`{1, 2}`} et B = {`{a, b, c}`}. Calculer A × B.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><strong>A × B = </strong>{`{(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)}`}</p>
                <p className="mt-2"><strong>card(A × B) = 2 × 3 = 6</strong></p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Combien de menus différents peut-on composer avec 3 entrées, 4 plats et 2 desserts ?</p>
                <div className="mt-3">
                  <Input placeholder="Votre réponse" value={userAnswers?.q2_2 || ''} onChange={(e) => setUserAnswers({...userAnswers, q2_2: e.target.value})} type="number" />
                </div>
                <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex2_2')}>
                  {showSolution?.ex2_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex2_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800"><strong>Réponse :</strong> 3 × 4 × 2 = <strong>24 menus</strong></p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
