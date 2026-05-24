'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil, ChevronDown, ChevronUp } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'

interface Chapter3Props {
  onBack: () => void
  onPageComplete: (pageIndex: number) => void
  completedPages: number[]
}

const pages = [
  { id: 0, title: "Introduction aux Probabilités", subtitle: "Pages 17-18 du cours" },
  { id: 1, title: "Épreuve Aléatoire et Univers", subtitle: "Page 19 du cours" },
  { id: 2, title: "Tribu et Événements", subtitle: "Pages 20-21 du cours" },
  { id: 3, title: "Définition d'une Probabilité", subtitle: "Page 22 du cours" },
  { id: 4, title: "Propriétés des Probabilités", subtitle: "Page 23 du cours" },
  { id: 5, title: "Cas Fini ou Dénombrable", subtitle: "Pages 24-25 du cours" }
]

export function Chapter3({ onBack, onPageComplete, completedPages }: Chapter3Props) {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Retour aux chapitres
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-slate-800">Chapitre 3 : Introduction aux Probabilités</h1>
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
              <Button key={page.id} variant={currentPage === idx ? "default" : completedPages.includes(idx) ? "secondary" : "outline"} size="sm" onClick={() => setCurrentPage(idx)} className={`flex-shrink-0 ${currentPage === idx ? 'bg-blue-500 hover:bg-blue-600' : ''}`}>
                {idx + 1}
                {completedPages.includes(idx) && <CheckCircle2 className="w-3 h-3 ml-1" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Card className="mb-6 border-2 border-blue-200">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl">{pages[currentPage].title}</CardTitle>
            <CardDescription className="text-blue-100">{pages[currentPage].subtitle}</CardDescription>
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

          <Button onClick={goToNextPage} disabled={currentPage === pages.length - 1} className="bg-blue-500 hover:bg-blue-600">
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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Qu'est-ce qu'une Probabilité ?</AlertTitle>
            <AlertDescription className="text-blue-900">
              Nous avons tous des notions intuitives de probabilités parce que la vie courante nous met en présence de phénomènes aléatoires.
            </AlertDescription>
          </Alert>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg">Historique</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-slate-700">
                Les premiers problèmes de probabilités datent du <strong>17ème siècle</strong> et sont liés à des jeux de hasard.
              </p>
              <p className="text-slate-700">
                La théorie des probabilités est un <strong>outil d'application et de modélisation</strong> en Physique, Biologie, Économie, Finance, Informatique...
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-amber-200 bg-amber-50">
              <CardHeader>
                <CardTitle className="text-base text-amber-800">Le Problème de Galilée</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-amber-900">
                  Le prince de Toscane demande à Galilée pourquoi, en lançant trois dés, on obtient plus souvent un total de 10 qu'un total de 9.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-purple-50">
              <CardHeader>
                <CardTitle className="text-base text-purple-800">Le Chevalier de Méré</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-purple-900">
                  Est-il plus facile d'obtenir un six au moins en lançant 4 fois un dé, ou un double six au moins en lançant 24 fois deux dés ?
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemples de Phénomènes Aléatoires</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-2">
              <ul className="list-disc list-inside space-y-2 text-slate-700">
                <li>Lancer un dé et observer la face supérieure</li>
                <li>Jouer à pile ou face</li>
                <li>Tirer une carte d'un paquet</li>
                <li>Observer le temps d'attente à un arrêt de bus</li>
                <li>Compter le nombre de clients dans une heure</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Question de Réflexion</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">Citez 3 autres exemples de phénomènes aléatoires dans la vie quotidienne.</p>
              <div className="mt-3">
                <Input placeholder="Vos exemples..." value={userAnswers?.q3_0 || ''} onChange={(e) => setUserAnswers({...userAnswers, q3_0: e.target.value})} />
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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Définitions Fondamentales</AlertTitle>
          </Alert>

          <div className="grid gap-4">
            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50">
                <CardTitle className="text-base">1. Épreuve Aléatoire</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-slate-700">
                  Une <strong>épreuve aléatoire</strong> est une expérience à plusieurs issues possibles ou résultats.
                </p>
                <p className="text-slate-600 text-sm mt-2">
                  Exemple : Lancer un dé, tirer une carte, etc.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50">
                <CardTitle className="text-base">2. Univers Ω</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-slate-700">
                  L'ensemble des résultats est appelé <strong>ensemble des états du monde</strong> ou <strong>univers</strong>, généralement noté <strong>Ω</strong>.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemples d'Univers</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Lancer un dé équilibré :</p>
                <p className="font-mono text-slate-700">Ω = {`{1, 2, 3, 4, 5, 6}`}</p>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Jeter une pièce :</p>
                <p className="font-mono text-slate-700">Ω = {`{P, F}`} (Pile, Face)</p>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Jeter une pièce n fois :</p>
                <p className="font-mono text-slate-700">Ω = {`{P, F}`}<sup>n</sup></p>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Nombre de pannes d'une machine :</p>
                <p className="font-mono text-slate-700">Ω = ℕ</p>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Durée de vie d'une machine :</p>
                <p className="font-mono text-slate-700">Ω = ℝ<sup>+</sup></p>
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
              <p className="font-medium">Décrire l'univers Ω pour : Lancer deux dés et noter la somme.</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q3_1 || ''} onChange={(e) => setUserAnswers({...userAnswers, q3_1: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex3_1')}>
                {showSolution?.ex3_1 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex3_1 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>Réponse :</strong> Ω = {`{2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12}`}</p>
                  <p className="text-sm mt-1">La somme de deux dés varie de 2 à 12</p>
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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Définition d'une Tribu</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Une famille de parties A ⊂ P(Ω) est une <strong>tribu</strong> si :
              </p>
              <div className="bg-slate-50 rounded-lg p-4 border space-y-2">
                <p className="font-mono">1. ∅ ∈ A</p>
                <p className="font-mono">2. Si A ∈ A alors Ā ∈ A</p>
                <p className="font-mono">3. Si A<sub>n</sub> ∈ A, n ∈ ℕ alors ⋃<sub>n∈ℕ</sub> A<sub>n</sub> ∈ A</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-3">
            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <p><strong>Événement :</strong> Tout élément de la tribu A</p>
              </CardContent>
            </Card>
            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <p><strong>∅ :</strong> Événement impossible</p>
              </CardContent>
            </Card>
            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <p><strong>Ω :</strong> Événement certain</p>
              </CardContent>
            </Card>
            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <p><strong>Événement élémentaire :</strong> Contient une seule éventualité</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Lancer d'un Dé</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">Ω = {`{1, 2, 3, 4, 5, 6}`}</p>
              <div className="bg-white rounded-lg p-4 border mt-3 space-y-2">
                <p><strong>A :</strong> "obtenir un nombre pair" = {`{2, 4, 6}`}</p>
                <p><strong>B :</strong> "obtenir un nombre ≥ 4" = {`{4, 5, 6}`}</p>
                <p><strong>Ā :</strong> "ne pas obtenir un pair" = {`{1, 3, 5}`}</p>
                <p><strong>A ∩ B :</strong> "pair et ≥ 4" = {`{4, 6}`}</p>
                <p><strong>A ∪ B :</strong> "pair ou ≥ 4" = {`{2, 4, 5, 6}`}</p>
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
              <p className="font-medium">Pour un lancer de dé, décrire l'événement "obtenir un multiple de 3"</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q3_2 || ''} onChange={(e) => setUserAnswers({...userAnswers, q3_2: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex3_2')}>
                {showSolution?.ex3_2 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex3_2 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>Réponse :</strong> {`{3, 6}`}</p>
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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Définition d'une Probabilité</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                On appelle <strong>probabilité</strong> sur (Ω, A) toute fonction P : A → [0, 1] vérifiant :
              </p>
              <div className="bg-slate-50 rounded-lg p-4 border space-y-3">
                <p className="font-mono">1. P(Ω) = 1</p>
                <p className="font-mono">2. Si A<sub>n</sub> ∈ A avec A<sub>i</sub> ∩ A<sub>j</sub> = ∅ (i ≠ j), alors :</p>
                <p className="font-mono text-center">P(⋃<sub>n≥1</sub> A<sub>n</sub>) = Σ<sub>n≥1</sub> P(A<sub>n</sub>)</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                <p className="text-amber-800 text-center font-semibold">
                  Le triplet (Ω, A, P) est appelé un <strong>espace probabilisé</strong>.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Dé Équilibré</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">Pour un dé équilibré : P({`{1}`}) = P({`{2}`}) = ... = P({`{6}`}) = 1/6</p>
              <p className="text-slate-700 mt-2">P("nombre pair") = P({`{2, 4, 6}`}) = 3/6 = 1/2</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">Calculer P("obtenir ≥ 5") pour un dé équilibré</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q3_3 || ''} onChange={(e) => setUserAnswers({...userAnswers, q3_3: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex3_3')}>
                {showSolution?.ex3_3 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex3_3 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>Réponse :</strong> P({`{5, 6}`}) = 2/6 = 1/3</p>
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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Propriétés des Probabilités</AlertTitle>
          </Alert>

          <div className="grid gap-3">
            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">P(∅) = 0</div>
                <p className="text-sm text-slate-600 text-center mt-2">L'événement impossible a une probabilité nulle</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">P(Ā) = 1 − P(A)</div>
                <p className="text-sm text-slate-600 text-center mt-2">Le complémentaire a la probabilité "restante"</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">Si A ⊂ B alors P(B) ≥ P(A)</div>
                <p className="text-sm text-slate-600 text-center mt-2">Croissance de la probabilité</p>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardContent className="pt-4">
                <div className="font-mono text-center text-lg">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</div>
                <p className="text-sm text-slate-600 text-center mt-2">Formule de Poincaré (ou formule d'addition)</p>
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
              <p className="text-slate-700">P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2</p>
              <p className="text-slate-700 mt-2">Calculer P(A ∪ B) et P(Ā)</p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>P(A ∪ B) = 0.4 + 0.5 − 0.2 = <strong>0.7</strong></p>
                <p>P(Ā) = 1 − 0.4 = <strong>0.6</strong></p>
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
              <p className="font-medium">P(A) = 0.3, P(B) = 0.4, P(A ∩ B) = 0.1. Calculer P(A ∪ B).</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q3_4 || ''} onChange={(e) => setUserAnswers({...userAnswers, q3_4: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex3_4')}>
                {showSolution?.ex3_4 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex3_4 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>Réponse :</strong> P(A ∪ B) = 0.3 + 0.4 − 0.1 = 0.6</p>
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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Cas Fini et Équiprobabilité</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Dans le cas où tous les singletons ont la même probabilité, on dit qu'il y a <strong>équiprobabilité</strong>.
              </p>
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800 text-center font-semibold text-lg">
                  Π(A) = |A| / |E|
                </p>
                <p className="text-sm text-amber-700 text-center mt-2">
                  Probabilité = (Nombre de cas favorables) / (Nombre de cas possibles)
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Le Paradoxe du Chevalier de Méré</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>A₁ :</strong> Obtenir au moins un 6 en quatre lancers d'un dé
              </p>
              <p className="text-slate-700">
                <strong>A₂ :</strong> Obtenir au moins un double 6 en 24 lancers de deux dés
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>P(A₁) = 1 − (5/6)⁴ ≈ <strong>0.518</strong></p>
                <p>P(A₂) = 1 − (35/36)²⁴ ≈ <strong>0.491</strong></p>
                <p className="text-sm text-slate-600 mt-2">
                  Le chevalier avait tort : A₁ est plus probable que A₂ !
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice : Problème de Galilée</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">Avec 3 dés, quelle est la probabilité d'obtenir une somme de 9 ? De 10 ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex3_5')}>
                {showSolution?.ex3_5 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex3_5 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">Total : 6³ = 216 combinaisons</p>
                  <p className="mt-2"><strong>Somme = 9 :</strong> 25 combinaisons → P = 25/216 ≈ 0.116</p>
                  <p><strong>Somme = 10 :</strong> 27 combinaisons → P = 27/216 = 0.125</p>
                  <p className="text-sm mt-2">10 est effectivement plus probable que 9 !</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
