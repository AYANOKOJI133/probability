'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil } from 'lucide-react'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Latex, Equation, Formula, DefinitionBox, PropertyBox, TheoremBox, M, D } from '@/components/ui/latex'

interface Chapter4Props {
  onBack: () => void
  onPageComplete: (pageIndex: number) => void
  completedPages: number[]
}

const pages = [
  { id: 0, title: "Introduction au Conditionnement", subtitle: "Pages 27-28 du cours" },
  { id: 1, title: "Probabilité Conditionnelle", subtitle: "Page 28 du cours" },
  { id: 2, title: "Théorème des Probabilités Totales", subtitle: "Page 31 du cours" },
  { id: 3, title: "Théorème de Bayes", subtitle: "Page 32 du cours" },
  { id: 4, title: "Indépendance", subtitle: "Pages 34-35 du cours" }
]

export function Chapter4({ onBack, onPageComplete, completedPages }: Chapter4Props) {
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
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-50">
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Retour aux chapitres
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-slate-800">Chapitre 4 : Conditionnement et Indépendance</h1>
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
              <Button key={page.id} variant={currentPage === idx ? "default" : completedPages.includes(idx) ? "secondary" : "outline"} size="sm" onClick={() => setCurrentPage(idx)} className={`flex-shrink-0 ${currentPage === idx ? 'bg-purple-500 hover:bg-purple-600' : ''}`}>
                {idx + 1}
                {completedPages.includes(idx) && <CheckCircle2 className="w-3 h-3 ml-1" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Card className="mb-6 border-2 border-purple-200">
          <CardHeader className="bg-gradient-to-r from-purple-500 to-violet-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl">{pages[currentPage].title}</CardTitle>
            <CardDescription className="text-purple-100">{pages[currentPage].subtitle}</CardDescription>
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

          <Button onClick={goToNextPage} disabled={currentPage === pages.length - 1} className="bg-purple-500 hover:bg-purple-600">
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
          <Alert className="border-purple-200 bg-purple-50">
            <AlertTitle className="text-purple-800">Le Conditionnement</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Dans certains cas, nous sommes appelés à calculer la probabilité d'un événement aléatoire A <strong>sachant qu'un autre événement B s'est réalisé</strong>.
              </p>
              <p className="text-slate-700">
                Il s'agit de calculer la probabilité d'un événement A avec une <strong>information supplémentaire</strong> qui est celle de la réalisation de l'événement B.
              </p>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <p className="text-purple-800">
                  <strong>Exemple :</strong> Quelle est la probabilité d'avoir 2 six sachant que le dé blanc a donné six ?
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple Intuitif</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Dans une classe de 30 élèves : 18 garçons, 12 filles. Parmi les garçons, 12 aiment le football.
              </p>
              <p className="text-slate-700 mt-2">
                Probabilité qu'un élève aime le football <strong>sachant que c'est un garçon</strong> ?
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><M>{`P(\\text{aime le football} \\mid \\text{garçon}) = \\frac{12}{18} = \\frac{2}{3}`}</M></p>
                <p className="text-sm text-slate-600 mt-2">
                  On restreint l'univers aux 18 garçons.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Question</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-medium">Donnez un exemple où on utiliserait une probabilité conditionnelle.</p>
              <div className="mt-3">
                <Input placeholder="Votre exemple..." value={userAnswers?.q4_0 || ''} onChange={(e) => setUserAnswers({...userAnswers, q4_0: e.target.value})} />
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
          <DefinitionBox 
            title="Probabilité Conditionnelle"
            formula="P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}"
            explanation="Soit (Ω, A, P) un espace de probabilité et B un événement tel que P(B) > 0. La probabilité de A sachant B est définie par cette formule."
          />

          <PropertyBox title="Propriété Importante" formula="P(A) \\times P(B \\mid A) = P(B) \\times P(A \\mid B)" />
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 29)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                On joue avec deux dés, un rouge et un blanc. Quelle est la probabilité d'avoir 2 six sachant que le dé blanc a donné six ?
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3 overflow-x-auto">
                <p><strong>Solution :</strong></p>
                <p><M>{`P(\\text{2 six} \\mid \\text{dé blanc} = 6) = \\frac{P(\\text{les deux sont 6})}{P(\\text{dé blanc} = 6)}`}</M></p>
                <p className="mt-2"><M>{`= \\frac{1/36}{1/6} = \\frac{1}{6}`}</M></p>
                <p className="text-sm text-slate-600 mt-2">
                  Sachant que le dé blanc est 6, il suffit que le dé rouge soit aussi 6 (probabilité 1/6).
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
            <CardContent className="pt-4">
              <p className="font-medium"><M>{`P(A) = 0.4,\\ P(B) = 0.5,\\ P(A \\cap B) = 0.2`}</M>. Calculer <M>{`P(A \\mid B)`}</M>.</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q4_1 || ''} onChange={(e) => setUserAnswers({...userAnswers, q4_1: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex4_1')}>
                {showSolution?.ex4_1 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex4_1 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>Réponse :</strong> <M>{`P(A \\mid B) = \\frac{0.2}{0.5} = 0.4`}</M></p>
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
            title="Partition"
            formula="\\bigcup_{n \\geq 1} B_n = \\Omega \\quad \\text{et} \\quad B_i \\cap B_j = \\emptyset \\ (i \\neq j)"
            explanation="Une suite (Bn)n≥1 d'événements est une partition de Ω si les Bn sont 2 à 2 disjoints et leur réunion est Ω."
          />

          <TheoremBox 
            title="Théorème des Probabilités Totales"
            formula="P(A) = \\sum_{n} P(A \\mid B_n) \\times P(B_n)"
          />
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Usine avec Trois Machines</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Une usine a 3 machines produisant respectivement 50%, 30%, 20% des pièces.
                Taux de défaut : 2%, 3%, 5%.
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3 overflow-x-auto">
                <p><strong>Probabilité qu'une pièce soit défectueuse :</strong></p>
                <p className="mt-2"><M>{`P(D) = P(D \\mid M_1)P(M_1) + P(D \\mid M_2)P(M_2) + P(D \\mid M_3)P(M_3)`}</M></p>
                <p><M>{`= 0.02 \\times 0.5 + 0.03 \\times 0.3 + 0.05 \\times 0.2`}</M></p>
                <p><M>{`= 0.01 + 0.009 + 0.01 = 2.9\\%`}</M></p>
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
              <p className="font-medium">Deux urnes : U₁ (3R, 2V), U₂ (1R, 4V). On tire une urne au hasard puis une boule. P(boule rouge) ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex4_2')}>
                {showSolution?.ex4_2 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex4_2 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                  <p className="text-emerald-800">
                    <M>{`P(R) = P(R \\mid U_1)P(U_1) + P(R \\mid U_2)P(U_2)`}</M>
                  </p>
                  <p className="mt-1"><M>{`= \\frac{3}{5} \\times \\frac{1}{2} + \\frac{1}{5} \\times \\frac{1}{2} = \\frac{3}{10} + \\frac{1}{10} = \\frac{4}{10} = 0.4`}</M></p>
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
          <TheoremBox 
            title="Théorème de Bayes"
            formula="P(B_k \\mid A) = \\frac{P(A \\mid B_k)P(B_k)}{\\sum_{n} P(A \\mid B_n)P(B_n)}"
          />

          <Card className="border-slate-200">
            <CardContent className="pt-4">
              <p className="text-slate-700 text-center">
                Permet de <strong>"retourner"</strong> les probabilités conditionnelles
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Diagnostic Médical</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Une maladie affecte 1% de la population. Un test détecte 99% des malades (sensibilité) mais donne 5% de faux positifs.
              </p>
              <p className="text-slate-700 mt-2">
                Quelle est la probabilité d'être malade si le test est positif ?
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3 overflow-x-auto">
                <p><M>{`P(\\text{Malade} \\mid \\text{Positif}) = \\frac{P(\\text{Positif} \\mid \\text{Malade})P(\\text{Malade})}{P(\\text{Positif})}`}</M></p>
                <p className="mt-2"><M>{`P(\\text{Positif}) = 0.99 \\times 0.01 + 0.05 \\times 0.99 = 0.0099 + 0.0495 = 0.0594`}</M></p>
                <p className="mt-1"><M>{`P(\\text{Malade} \\mid \\text{Positif}) = \\frac{0.0099}{0.0594} \\approx 16.7\\%`}</M></p>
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
              <p className="font-medium">Avec l'exemple des urnes précédent, si on tire une rouge, quelle est la probabilité qu'elle vienne de U₁ ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex4_3')}>
                {showSolution?.ex4_3 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex4_3 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                  <p className="text-emerald-800">
                    <M>{`P(U_1 \\mid R) = \\frac{\\frac{3}{5} \\times \\frac{1}{2}}{\\frac{4}{10}} = \\frac{\\frac{3}{10}}{\\frac{4}{10}} = \\frac{3}{4} = 75\\%`}</M>
                  </p>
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
            title="Définition de l'Indépendance"
            formula="P(A \\cap B) = P(A) \\times P(B)"
            explanation="A et B sont indépendants si la réalisation de A n'affecte pas celle de B. Si P(B) > 0, cela équivaut à : P(A|B) = P(A)"
          />

          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="pt-4">
              <p className="text-amber-800"><strong>Attention :</strong> Indépendance mutuelle ≠ Indépendance 2 à 2</p>
              <p className="text-sm text-amber-700 mt-1">
                L'indépendance mutuelle implique l'indépendance 2 à 2, mais la réciproque est fausse !
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Lancers Successifs</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-slate-700">
                Lancer une pièce 2 fois. A = "1er lancer = Pile", B = "2ème lancer = Face"
              </p>
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><M>{`P(A) = \\frac{1}{2},\\ P(B) = \\frac{1}{2}`}</M></p>
                <p><M>{`P(A \\cap B) = P(\\text{Pile puis Face}) = \\frac{1}{4} = P(A) \\times P(B)`}</M></p>
                <p className="font-semibold mt-2">→ A et B sont indépendants</p>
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
              <p className="font-medium"><M>{`P(A) = 0.4,\\ P(B) = 0.5,\\ P(A \\cap B) = 0.2`}</M>. A et B sont-ils indépendants ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex4_4')}>
                {showSolution?.ex4_4 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex4_4 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">
                    <M>{`P(A) \\times P(B) = 0.4 \\times 0.5 = 0.2 = P(A \\cap B)`}</M>
                  </p>
                  <p className="mt-1"><strong>OUI, A et B sont indépendants !</strong></p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
