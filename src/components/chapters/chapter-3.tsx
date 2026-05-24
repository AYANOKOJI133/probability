'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil, ChevronDown, ChevronUp } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Latex, Equation, Formula, DefinitionBox, PropertyBox, TheoremBox, M, D } from '@/components/ui/latex'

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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Définitions Fondamentales</AlertTitle>
          </Alert>

          <div className="grid gap-4">
            <DefinitionBox 
              title="1. Épreuve Aléatoire"
              formula=""
              explanation="Une épreuve aléatoire est une expérience à plusieurs issues possibles ou résultats."
            />

            <DefinitionBox 
              title="2. Univers Ω"
              formula="\\Omega = \\{\\text{tous les résultats possibles}\\}"
              explanation="L'ensemble des résultats est appelé ensemble des états du monde ou univers, généralement noté Ω."
            />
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
                <Equation>{`\\Omega = \\{1, 2, 3, 4, 5, 6\\}`}</Equation>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Jeter une pièce :</p>
                <Equation>{`\\Omega = \\{P, F\\} \\text{ (Pile, Face)}`}</Equation>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Jeter une pièce n fois :</p>
                <Equation>{`\\Omega = \\{P, F\\}^n`}</Equation>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Nombre de pannes d'une machine :</p>
                <Equation>{`\\Omega = \\mathbb{N}`}</Equation>
              </div>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-medium">Durée de vie d'une machine :</p>
                <Equation>{`\\Omega = \\mathbb{R}^+`}</Equation>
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
                  <p className="text-emerald-800"><strong>Réponse :</strong> <M>{`\\Omega = \\{2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12\\}`}</M></p>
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
            title="Définition d'une Tribu"
            formula="\\mathcal{A} \\subset \\mathcal{P}(\\Omega)"
            explanation="Une famille de parties A ⊂ P(Ω) est une tribu si elle vérifie les trois axiomes suivants :"
          />

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <div className="bg-slate-50 rounded-lg p-4 border space-y-3">
                <p className="font-mono"><M>{`1.\\ \\emptyset \\in \\mathcal{A}`}</M></p>
                <p className="font-mono"><M>{`2.\\ \\text{Si } A \\in \\mathcal{A} \\text{ alors } \\bar{A} \\in \\mathcal{A}`}</M></p>
                <p className="font-mono"><M>{`3.\\ \\text{Si } A_n \\in \\mathcal{A}, n \\in \\mathbb{N} \\text{ alors } \\bigcup_{n\\in\\mathbb{N}} A_n \\in \\mathcal{A}`}</M></p>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-3">
            <PropertyBox title="Événement" formula="A \\in \\mathcal{A}" />
            <PropertyBox title="Événement Impossible" formula="\\emptyset" />
            <PropertyBox title="Événement Certain" formula="\\Omega" />
            <PropertyBox title="Événement Élémentaire" formula="\\{\\omega\\} \\text{ (une seule éventualité)}" />
          </div>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Lancer d'un Dé</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700"><M>{`\\Omega = \\{1, 2, 3, 4, 5, 6\\}`}</M></p>
              <div className="bg-white rounded-lg p-4 border mt-3 space-y-2 overflow-x-auto">
                <p><strong>A :</strong> "obtenir un nombre pair" = <M>{`\\{2, 4, 6\\}`}</M></p>
                <p><strong>B :</strong> "obtenir un nombre ≥ 4" = <M>{`\\{4, 5, 6\\}`}</M></p>
                <p><strong>Ā :</strong> "ne pas obtenir un pair" = <M>{`\\{1, 3, 5\\}`}</M></p>
                <p><strong>A ∩ B :</strong> "pair et ≥ 4" = <M>{`\\{4, 6\\}`}</M></p>
                <p><strong>A ∪ B :</strong> "pair ou ≥ 4" = <M>{`\\{2, 4, 5, 6\\}`}</M></p>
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
                  <p className="text-emerald-800"><strong>Réponse :</strong> <M>{`\\{3, 6\\}`}</M></p>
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
            title="Définition d'une Probabilité"
            formula="P : \\mathcal{A} \\rightarrow [0, 1]"
            explanation="On appelle probabilité sur (Ω, A) toute fonction P : A → [0, 1] vérifiant les axiomes de Kolmogorov :"
          />

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <div className="bg-slate-50 rounded-lg p-4 border space-y-3">
                <p><M>{`1.\\ P(\\Omega) = 1`}</M></p>
                <p><M>{`2.\\ \\text{Si } A_n \\in \\mathcal{A} \\text{ avec } A_i \\cap A_j = \\emptyset\\ (i \\neq j)`}</M></p>
                <Equation>{`P\\left(\\bigcup_{n \\geq 1} A_n\\right) = \\sum_{n \\geq 1} P(A_n)`}</Equation>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                <p className="text-amber-800 text-center font-semibold">
                  Le triplet <M>{`(\\Omega, \\mathcal{A}, P)`}</M> est appelé un <strong>espace probabilisé</strong>.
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
              <p className="text-slate-700">Pour un dé équilibré : <M>{`P(\\{1\\}) = P(\\{2\\}) = \\cdots = P(\\{6\\}) = \\frac{1}{6}`}</M></p>
              <p className="text-slate-700 mt-2"><M>{`P(\\text{"nombre pair"}) = P(\\{2, 4, 6\\}) = \\frac{3}{6} = \\frac{1}{2}`}</M></p>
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
                  <p className="text-emerald-800"><strong>Réponse :</strong> <M>{`P(\\{5, 6\\}) = \\frac{2}{6} = \\frac{1}{3}`}</M></p>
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
          <Alert className="border-blue-200 bg-blue-50">
            <AlertTitle className="text-blue-800">Propriétés des Probabilités</AlertTitle>
          </Alert>

          <div className="grid gap-3">
            <PropertyBox title="Probabilité de l'Impossible" formula="P(\\emptyset) = 0" />
            
            <PropertyBox title="Probabilité du Complémentaire" formula="P(\\bar{A}) = 1 - P(A)" />
            
            <PropertyBox title="Croissance" formula="A \\subset B \\Rightarrow P(B) \\geq P(A)" />
            
            <TheoremBox 
              title="Formule de Poincaré (Addition)"
              formula="P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"
            />
          </div>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple d'Application</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700"><M>{`P(A) = 0.4,\\ P(B) = 0.5,\\ P(A \\cap B) = 0.2`}</M></p>
              <p className="text-slate-700 mt-2">Calculer <M>{`P(A \\cup B)`}</M> et <M>{`P(\\bar{A})`}</M></p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><M>{`P(A \\cup B) = 0.4 + 0.5 - 0.2 = 0.7`}</M></p>
                <p><M>{`P(\\bar{A}) = 1 - 0.4 = 0.6`}</M></p>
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
              <p className="font-medium"><M>{`P(A) = 0.3,\\ P(B) = 0.4,\\ P(A \\cap B) = 0.1`}</M>. Calculer <M>{`P(A \\cup B)`}</M>.</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q3_4 || ''} onChange={(e) => setUserAnswers({...userAnswers, q3_4: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex3_4')}>
                {showSolution?.ex3_4 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex3_4 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>Réponse :</strong> <M>{`P(A \\cup B) = 0.3 + 0.4 - 0.1 = 0.6`}</M></p>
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
            title="Cas Fini et Équiprobabilité"
            formula="P(A) = \\frac{|A|}{|\\Omega|} = \\frac{\\text{cas favorables}}{\\text{cas possibles}}"
            explanation="Dans le cas où tous les singletons ont la même probabilité, on dit qu'il y a équiprobabilité."
          />

          <Card className="border-slate-200">
            <CardContent className="pt-4">
              <p className="text-slate-700 text-center">
                <strong>Probabilité = (Nombre de cas favorables) / (Nombre de cas possibles)</strong>
              </p>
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
              <div className="bg-white rounded-lg p-4 border mt-3 overflow-x-auto">
                <p><M>{`P(A_1) = 1 - \\left(\\frac{5}{6}\\right)^4 \\approx 0.518`}</M></p>
                <p><M>{`P(A_2) = 1 - \\left(\\frac{35}{36}\\right)^{24} \\approx 0.491`}</M></p>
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
                  <p className="text-emerald-800">Total : <M>{`6^3 = 216`}</M> combinaisons</p>
                  <p className="mt-2"><strong>Somme = 9 :</strong> 25 combinaisons → <M>{`P = \\frac{25}{216} \\approx 0.116`}</M></p>
                  <p><strong>Somme = 10 :</strong> 27 combinaisons → <M>{`P = \\frac{27}{216} = 0.125`}</M></p>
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
