'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, BookOpen, Pencil } from 'lucide-react'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'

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
                <p>P(aime le football | garçon) = 12/18 = <strong>2/3</strong></p>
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
          <Alert className="border-purple-200 bg-purple-50">
            <AlertTitle className="text-purple-800">Définition de la Probabilité Conditionnelle</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                Soit (Ω, A, P) un espace de probabilité et B un événement tel que P(B) &gt; 0.
              </p>
              <div className="bg-gradient-to-r from-purple-100 to-violet-100 rounded-lg p-6 text-center">
                <p className="text-slate-700 mb-2">Probabilité de A sachant B :</p>
                <div className="bg-white rounded-lg p-4 text-2xl font-mono border-2 border-purple-300 inline-block px-8">
                  P(A|B) = P(A ∩ B) / P(B)
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <p className="text-amber-800"><strong>Propriété importante :</strong></p>
            <p className="font-mono text-center mt-2">P(A) × P(B|A) = P(B) × P(A|B)</p>
          </div>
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
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><strong>Solution :</strong></p>
                <p>P(2 six | dé blanc = 6) = P(les deux sont 6) / P(dé blanc = 6)</p>
                <p className="mt-2">= (1/36) / (1/6) = <strong>1/6</strong></p>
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
              <p className="font-medium">P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2. Calculer P(A|B).</p>
              <div className="mt-3">
                <Input placeholder="Votre réponse" value={userAnswers?.q4_1 || ''} onChange={(e) => setUserAnswers({...userAnswers, q4_1: e.target.value})} />
              </div>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex4_1')}>
                {showSolution?.ex4_1 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex4_1 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800"><strong>Réponse :</strong> P(A|B) = 0.2 / 0.5 = 0.4</p>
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
          <Alert className="border-purple-200 bg-purple-50">
            <AlertTitle className="text-purple-800">Partition et Théorème des Probabilités Totales</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-base">Définition : Partition</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <p className="text-slate-700">
                Une suite (B<sub>n</sub>)<sub>n≥1</sub> d'événements est une <strong>partition de Ω</strong> si les B<sub>n</sub> sont 2 à 2 disjoints et leur réunion est Ω.
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50">
            <CardHeader>
              <CardTitle className="text-base text-purple-800">Théorème des Probabilités Totales</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="font-mono text-center text-lg">
                P(A) = Σ<sub>n</sub> P(A|B<sub>n</sub>) × P(B<sub>n</sub>)
              </div>
            </CardContent>
          </Card>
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
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p><strong>Probabilité qu'une pièce soit défectueuse :</strong></p>
                <p className="mt-2">P(D) = P(D|M₁)P(M₁) + P(D|M₂)P(M₂) + P(D|M₃)P(M₃)</p>
                <p>= 0.02×0.5 + 0.03×0.3 + 0.05×0.2</p>
                <p>= 0.01 + 0.009 + 0.01 = <strong>2.9%</strong></p>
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
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">
                    P(R) = P(R|U₁)P(U₁) + P(R|U₂)P(U₂)
                  </p>
                  <p className="mt-1">= (3/5)(1/2) + (1/5)(1/2) = 3/10 + 1/10 = <strong>4/10 = 0.4</strong></p>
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
          <Alert className="border-purple-200 bg-purple-50">
            <AlertTitle className="text-purple-800">Théorème de Bayes</AlertTitle>
          </Alert>

          <Card className="border-purple-200 bg-purple-50">
            <CardContent className="pt-4">
              <p className="text-slate-700 mb-2">Soit (B<sub>n</sub>) une partition de Ω. Pour tout k :</p>
              <div className="bg-white rounded-lg p-4 text-center font-mono border">
                P(B<sub>k</sub>|A) = P(A|B<sub>k</sub>)P(B<sub>k</sub>) / Σ<sub>n</sub> P(A|B<sub>n</sub>)P(B<sub>n</sub>)
              </div>
              <p className="text-sm text-slate-600 mt-3 text-center">
                Permet de "retourner" les probabilités conditionnelles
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
              <div className="bg-white rounded-lg p-4 border mt-3">
                <p>P(Malade|Positif) = P(Positif|Malade)P(Malade) / P(Positif)</p>
                <p className="mt-2">P(Positif) = 0.99×0.01 + 0.05×0.99 = 0.0099 + 0.0495 = 0.0594</p>
                <p className="mt-1">P(Malade|Positif) = 0.0099 / 0.0594 ≈ <strong>16.7%</strong></p>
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
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">
                    P(U₁|R) = (3/5 × 1/2) / (4/10) = (3/10) / (4/10) = <strong>3/4 = 75%</strong>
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
          <Alert className="border-purple-200 bg-purple-50">
            <AlertTitle className="text-purple-800">Définition de l'Indépendance</AlertTitle>
          </Alert>

          <Card className="border-slate-200">
            <CardContent className="pt-4 space-y-4">
              <p className="text-slate-700">
                A et B sont <strong>indépendants</strong> si la réalisation de A n'affecte pas celle de B.
              </p>
              <div className="bg-gradient-to-r from-purple-100 to-violet-100 rounded-lg p-6 text-center">
                <div className="bg-white rounded-lg p-4 text-2xl font-mono border-2 border-purple-300">
                  P(A ∩ B) = P(A) × P(B)
                </div>
              </div>
              <p className="text-slate-700">
                Si P(B) &gt; 0, cela équivaut à : P(A|B) = P(A)
              </p>
            </CardContent>
          </Card>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <p className="text-amber-800"><strong>Attention :</strong> Indépendance mutuelle ≠ Indépendance 2 à 2</p>
            <p className="text-sm text-amber-700 mt-1">
              L'indépendance mutuelle implique l'indépendance 2 à 2, mais la réciproque est fausse !
            </p>
          </div>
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
                <p>P(A) = 1/2, P(B) = 1/2</p>
                <p>P(A ∩ B) = P(Pile puis Face) = 1/4 = P(A) × P(B)</p>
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
              <p className="font-medium">P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2. A et B sont-ils indépendants ?</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => toggleSolution('ex4_4')}>
                {showSolution?.ex4_4 ? 'Masquer' : 'Voir la solution'}
              </Button>
              {showSolution?.ex4_4 && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-emerald-800">
                    P(A) × P(B) = 0.4 × 0.5 = 0.2 = P(A ∩ B)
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
