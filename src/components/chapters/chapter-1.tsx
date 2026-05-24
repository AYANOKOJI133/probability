'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Lightbulb, 
  BookOpen, 
  Pencil,
  Calculator,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'

interface Chapter1Props {
  onBack: () => void
  onPageComplete: (pageIndex: number) => void
  completedPages: number[]
}

const pages = [
  {
    id: 0,
    title: "Introduction à l'Analyse Combinatoire",
    subtitle: "Page 4 du cours"
  },
  {
    id: 1,
    title: "Arrangements - Définition",
    subtitle: "Page 5 du cours"
  },
  {
    id: 2,
    title: "Arrangements avec Répétition",
    subtitle: "Page 6 du cours"
  },
  {
    id: 3,
    title: "Arrangements sans Répétition",
    subtitle: "Page 7 du cours"
  },
  {
    id: 4,
    title: "Permutations sans Répétition",
    subtitle: "Page 8 du cours"
  },
  {
    id: 5,
    title: "Permutations avec Répétition",
    subtitle: "Page 9 du cours"
  },
  {
    id: 6,
    title: "Combinaisons sans Remise",
    subtitle: "Page 10-11 du cours"
  },
  {
    id: 7,
    title: "Combinaisons avec Remise",
    subtitle: "Page 12 du cours"
  },
  {
    id: 8,
    title: "Propriétés des Combinaisons",
    subtitle: "Page 13 du cours"
  }
]

export function Chapter1({ onBack, onPageComplete, completedPages }: Chapter1Props) {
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

  // Page content based on current page
  const renderPageContent = () => {
    switch (currentPage) {
      case 0:
        return <Page0 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 1:
        return <Page1 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 2:
        return <Page2 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 3:
        return <Page3 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 4:
        return <Page4 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 5:
        return <Page5 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 6:
        return <Page6 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 7:
        return <Page7 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      case 8:
        return <Page8 showSolution={showSolution} toggleSolution={toggleSolution} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Retour aux chapitres
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-slate-800">Chapitre 1 : Analyse Combinatoire</h1>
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

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {pages.map((page, idx) => (
              <Button
                key={page.id}
                variant={currentPage === idx ? "default" : completedPages.includes(idx) ? "secondary" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(idx)}
                className={`flex-shrink-0 ${currentPage === idx ? 'bg-amber-500 hover:bg-amber-600' : ''}`}
              >
                {idx + 1}
                {completedPages.includes(idx) && <CheckCircle2 className="w-3 h-3 ml-1" />}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        <Card className="mb-6 border-2 border-amber-200">
          <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl">{pages[currentPage].title}</CardTitle>
            <CardDescription className="text-amber-100">{pages[currentPage].subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {renderPageContent()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button 
            variant="outline" 
            onClick={goToPrevPage}
            disabled={currentPage === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Page Précédente
          </Button>
          
          <div className="flex gap-2">
            {!isPageCompleted && (
              <Button 
                onClick={markComplete}
                className="bg-emerald-500 hover:bg-emerald-600"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" /> Marquer comme Complété
              </Button>
            )}
          </div>

          <Button 
            onClick={goToNextPage}
            disabled={currentPage === pages.length - 1}
            className="bg-amber-500 hover:bg-amber-600"
          >
            Page Suivante <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  )
}

// Page 0: Introduction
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
          <Alert className="border-amber-200 bg-amber-50">
            <Calculator className="w-5 h-5 text-amber-600" />
            <AlertTitle className="text-amber-800">Qu'est-ce que l'Analyse Combinatoire ?</AlertTitle>
            <AlertDescription className="text-amber-900">
              L'analyse combinatoire est une branche des mathématiques qui étudie <strong>comment compter les objets</strong>.
            </AlertDescription>
          </Alert>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-amber-500">📌</span>
                Les Types de Dispositions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Pour compter correctement, il faut distinguer <strong>deux critères</strong> :
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-blue-50 border-blue-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-blue-800">1. L'Ordre Compte-t-il ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-blue-900">
                      <li><strong>Ordre important :</strong> ABC ≠ BAC</li>
                      <li><strong>Ordre non important :</strong> {`{A,B,C} = {B,A,C}`}</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-purple-50 border-purple-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-purple-800">2. Y a-t-il Répétition ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-purple-900">
                      <li><strong>Avec répétition :</strong> Un même objet peut être choisi plusieurs fois (AAB autorisé)</li>
                      <li><strong>Sans répétition :</strong> Chaque objet est choisi une seule fois (AAB interdit)</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-slate-100 rounded-lg p-4">
                <h4 className="font-semibold text-slate-800 mb-2">📋 Tableau Récapitulatif</h4>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Type</th>
                      <th className="text-center py-2">Ordre</th>
                      <th className="text-center py-2">Répétition</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Arrangements avec répétition</td>
                      <td className="text-center">✓</td>
                      <td className="text-center">✓</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Arrangements sans répétition</td>
                      <td className="text-center">✓</td>
                      <td className="text-center">✗</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Permutations</td>
                      <td className="text-center">✓</td>
                      <td className="text-center">✗</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2 font-medium">Combinaisons sans remise</td>
                      <td className="text-center">✗</td>
                      <td className="text-center">✗</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium">Combinaisons avec remise</td>
                      <td className="text-center">✗</td>
                      <td className="text-center">✓</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple Concret 1 : L'Ordre Compte</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> Un code PIN à 4 chiffres.
              </p>
              <div className="bg-white rounded-lg p-4 border">
                <p><strong>1234</strong> est différent de <strong>4321</strong></p>
                <p className="text-sm text-slate-600 mt-2">
                  → L'ordre des chiffres est important, c'est un <strong>arrangement</strong>.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-lg text-blue-800">Exemple Concret 2 : L'Ordre Ne Compte Pas</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> Choisir 3 amis pour former une équipe.
              </p>
              <div className="bg-white rounded-lg p-4 border">
                <p>L'équipe {`{Alice, Bob, Charlie}`} = {`{Charlie, Alice, Bob}`}</p>
                <p className="text-sm text-slate-600 mt-2">
                  → L'ordre ne compte pas, c'est une <strong>combinaison</strong>.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200">
            <CardHeader className="bg-purple-50">
              <CardTitle className="text-lg text-purple-800">Exemple Concret 3 : Avec ou Sans Répétition</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation A (avec répétition) :</strong> Un code PIN peut avoir le même chiffre plusieurs fois : <strong>1111</strong> est valide.
              </p>
              <p className="text-slate-700">
                <strong>Situation B (sans répétition) :</strong> Un tirage de cartes : une fois qu'une carte est tirée, elle ne peut pas être tirée à nouveau.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice : Identifier le Type de Disposition</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="font-medium">Question 1 : On tire 3 cartes d'un jeu de 52 cartes, sans les remettre. L'ordre compte-t-il pour savoir combien de mains différentes on peut avoir ?</p>
                  <div className="mt-3 flex gap-2">
                    <Input 
                      placeholder="Votre réponse (ordre compte / ordre ne compte pas)"
                      value={userAnswers?.q1_0 || ''}
                      onChange={(e) => setUserAnswers({...userAnswers, q1_0: e.target.value})}
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2"
                    onClick={() => toggleSolution('ex0_1')}
                  >
                    {showSolution?.ex0_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                    {showSolution?.ex0_1 ? 'Masquer la solution' : 'Voir la solution'}
                  </Button>
                  {showSolution?.ex0_1 && (
                    <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                      <p className="text-emerald-800">
                        <strong>Réponse :</strong> L'ordre NE compte PAS pour une main de cartes. {`{As♥, Roi♠, Dame♦}`} est la même main que {`{Dame♦, As♥, Roi♠`}. 
                        C'est une <strong>combinaison sans remise</strong>.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="font-medium">Question 2 : On forme un mot de 3 lettres avec l'alphabet {`{A, B, C}`}. Peut-on utiliser la même lettre plusieurs fois ?</p>
                  <div className="mt-3">
                    <Input 
                      placeholder="Votre réponse"
                      value={userAnswers?.q1_0b || ''}
                      onChange={(e) => setUserAnswers({...userAnswers, q1_0b: e.target.value})}
                    />
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2"
                    onClick={() => toggleSolution('ex0_2')}
                  >
                    {showSolution?.ex0_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                    {showSolution?.ex0_2 ? 'Masquer la solution' : 'Voir la solution'}
                  </Button>
                  {showSolution?.ex0_2 && (
                    <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                      <p className="text-emerald-800">
                        <strong>Réponse :</strong> OUI, on peut répéter les lettres ! On peut former AAA, AAB, ABC, BBB, etc.
                        C'est un <strong>arrangement avec répétition</strong>. Le nombre de mots est 3³ = 27.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Page 1: Arrangements - Définition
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
            <Calculator className="w-5 h-5 text-blue-600" />
            <AlertTitle className="text-blue-800">Définition des Arrangements</AlertTitle>
            <AlertDescription className="text-blue-900">
              Soit un ensemble E de n objets. On appelle <strong>arrangements de p objets</strong> toutes les suites ordonnées de p objets pris parmi les n objets.
            </AlertDescription>
          </Alert>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-amber-500">📝</span>
                Notation et Conditions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-slate-100 rounded-lg p-4">
                <p className="text-slate-700">
                  Le nombre d'arrangements de p objets parmi n est noté :
                </p>
                <div className="bg-white rounded-lg p-4 my-3 text-center text-xl font-mono border">
                  A<sub>n</sub><sup>p</sup>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-emerald-50 border-emerald-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-emerald-800">Conditions Nécessaires</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-emerald-900">
                      <li>✓ <strong>1 ≤ p ≤ n</strong> (on ne peut pas prendre plus d'objets qu'il n'y en a)</li>
                      <li>✓ <strong>(n, p) ∈ ℕ*²</strong> (n et p sont des entiers naturels non nuls)</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-red-50 border-red-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-red-800">Cas Impossible</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-red-900">
                      Si <strong>n &lt; p</strong>, alors <strong>A<sub>n</sub><sup>p</sup> = 0</strong>
                    </p>
                    <p className="text-xs text-red-700 mt-2">
                      On ne peut pas arranger plus d'objets qu'on en possède !
                    </p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-lg text-amber-800">🔑 Point Clé : L'Ordre Compte</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-amber-900">
                Dans un arrangement, <strong>l'ordre des objets est important</strong>. 
                Les suites (A, B, C) et (C, B, A) sont deux arrangements différents !
              </p>
              <div className="bg-white rounded-lg p-4 mt-3 border">
                <p className="font-mono text-center">
                  (A, B) ≠ (B, A) → Ce sont 2 arrangements différents
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Courses au Podium</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> 10 athlètes participent à une course. Combien de podiums possibles (1er, 2e, 3e) ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Analyse :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>n = 10 athlètes</li>
                  <li>p = 3 places sur le podium</li>
                  <li>L'ordre compte : être 1er ≠ être 2e</li>
                </ul>
                <p className="text-emerald-700 font-medium">
                  → C'est un arrangement A<sub>10</sub><sup>3</sup>
                </p>
              </div>
              
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800">
                  <strong>Intuition :</strong> Pour le 1er rang : 10 choix possibles. Pour le 2e rang : 9 choix restants. Pour le 3e rang : 8 choix restants.
                </p>
                <p className="text-amber-900 font-bold mt-2">
                  Total = 10 × 9 × 8 = 720 podiums possibles
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-lg text-blue-800">Exemple : Code à 4 Chiffres</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> Combien de codes de 4 chiffres différents peut-on former avec les chiffres 0-9 ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border">
                <p><strong>Analyse :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>n = 10 chiffres (0,1,2,3,4,5,6,7,8,9)</li>
                  <li>p = 4 positions</li>
                  <li>Sans répétition (chiffres différents)</li>
                  <li>L'ordre compte</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercice : Appliquer la Définition</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : On a 5 lettres {`{A, B, C, D, E}`}. Combien de mots de 3 lettres différentes peut-on former si l'ordre compte ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse (nombre)"
                    value={userAnswers?.q1_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q1_1: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex1_1')}
                >
                  {showSolution?.ex1_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex1_1 ? 'Masquer la solution' : 'Voir la solution'}
                </Button>
                {showSolution?.ex1_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> 60 mots différents
                    </p>
                    <p className="text-sm mt-2">
                      <strong>Explication :</strong> C'est un arrangement A<sub>5</sub><sup>3</sup> = 5 × 4 × 3 = 60
                    </p>
                    <p className="text-xs mt-1 text-emerald-600">
                      5 choix pour la 1ère lettre, puis 4 pour la 2e, puis 3 pour la 3e.
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Peut-on calculer A<sub>3</sub><sup>5</sup> ? Expliquez.</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q1_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q1_2: e.target.value})}
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex1_2')}
                >
                  {showSolution?.ex1_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex1_2 ? 'Masquer la solution' : 'Voir la solution'}
                </Button>
                {showSolution?.ex1_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> A<sub>3</sub><sup>5</sup> = 0
                    </p>
                    <p className="text-sm mt-2">
                      <strong>Explication :</strong> n = 3 et p = 5. Comme n &lt; p (3 &lt; 5), il est impossible de choisir 5 objets parmi 3. Par définition, le résultat est 0.
                    </p>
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

// Page 2: Arrangements avec Répétition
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
            <Calculator className="w-5 h-5 text-purple-600" />
            <AlertTitle className="text-purple-800">Arrangements avec Répétition</AlertTitle>
            <AlertDescription className="text-purple-900">
              Lorsqu'un objet peut être observé <strong>plusieurs fois</strong>, le nombre d'arrangements avec répétition est :
            </AlertDescription>
          </Alert>

          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 text-center">
            <p className="text-slate-700 mb-2">Formule :</p>
            <div className="bg-white rounded-lg p-4 text-3xl font-mono border-2 border-purple-300 inline-block px-8">
              A<sub>n</sub><sup>p</sup> = n<sup>p</sup>
            </div>
          </div>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-purple-500">🤔</span>
                Pourquoi n<sup>p</sup> ?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Dans un arrangement avec répétition :
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
                <li>On a <strong>n choix</strong> pour la <strong>1ère position</strong></li>
                <li>On a <strong>n choix</strong> pour la <strong>2ème position</strong> (car on peut répéter !)</li>
                <li>On a <strong>n choix</strong> pour la <strong>3ème position</strong></li>
                <li>... et ainsi de suite pour p positions</li>
              </ul>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <p className="text-purple-800">
                  <strong>Total :</strong> n × n × n × ... × n (p fois) = <strong>n<sup>p</sup></strong>
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 6)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Énoncé :</strong> Soit E = {`{a, b, c, d}`}, combien de mots de 3 lettres peut-on former à partir des éléments de E ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Solution pas à pas :</strong></p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li>n = 4 lettres disponibles (a, b, c, d)</li>
                  <li>p = 3 positions à remplir</li>
                  <li>On peut répéter les lettres → arrangement avec répétition</li>
                </ul>
                
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <p className="text-purple-800">
                    <strong>Calcul :</strong> A<sub>4</sub><sup>3</sup> = 4³ = <strong>64 mots</strong>
                  </p>
                </div>
                
                <p className="text-sm text-slate-600">
                  Exemples de mots : aaa, aab, abc, ddd, bad, ...
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-lg text-blue-800">Autre Exemple : Code PIN</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> Combien de codes PIN à 4 chiffres existe-t-il ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border">
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>n = 10 chiffres (0-9)</li>
                  <li>p = 4 positions</li>
                  <li>Avec répétition (1111 est possible)</li>
                </ul>
                <div className="bg-blue-50 rounded-lg p-3 mt-3 border border-blue-200">
                  <p className="text-blue-800">
                    <strong>Calcul :</strong> 10⁴ = <strong>10 000 codes PIN</strong>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices : Arrangements avec Répétition</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : Combien de mots de passe de 6 caractères (lettres minuscules uniquement) peut-on créer ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q2_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q2_1: e.target.value})}
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex2_1')}
                >
                  {showSolution?.ex2_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex2_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex2_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> 26⁶ = <strong>308 915 776 mots de passe</strong>
                    </p>
                    <p className="text-sm mt-2">
                      n = 26 lettres, p = 6 positions. A<sub>26</sub><sup>6</sup> = 26⁶
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Combien de résultats possibles quand on lance un dé 3 fois de suite ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q2_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q2_2: e.target.value})}
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex2_2')}
                >
                  {showSolution?.ex2_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex2_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex2_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> 6³ = <strong>216 résultats possibles</strong>
                    </p>
                    <p className="text-sm mt-2">
                      n = 6 faces du dé, p = 3 lancers. Chaque lancer a 6 issues possibles.
                    </p>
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

// Page 3: Arrangements sans Répétition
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
            <Calculator className="w-5 h-5 text-blue-600" />
            <AlertTitle className="text-blue-800">Arrangements sans Répétition</AlertTitle>
            <AlertDescription className="text-blue-900">
              Lorsque chaque objet ne peut être observé qu'une <strong>seule fois</strong>, le nombre d'arrangements sans répétition est :
            </AlertDescription>
          </Alert>

          <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-6 text-center">
            <p className="text-slate-700 mb-2">Formule :</p>
            <div className="bg-white rounded-lg p-4 text-2xl font-mono border-2 border-blue-300 inline-block px-6">
              A<sub>n</sub><sup>p</sup> = n! / (n-p)!
            </div>
          </div>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-blue-500">🤔</span>
                Pourquoi cette formule ?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Sans répétition, à chaque choix, on a un objet de moins disponible :
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
                <li><strong>1ère position :</strong> n choix possibles</li>
                <li><strong>2ème position :</strong> (n-1) choix restants</li>
                <li><strong>3ème position :</strong> (n-2) choix restants</li>
                <li>...</li>
                <li><strong>pème position :</strong> (n-p+1) choix restants</li>
              </ul>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-blue-800">
                  <strong>Total :</strong> n × (n-1) × (n-2) × ... × (n-p+1)
                </p>
                <p className="text-blue-700 mt-2">
                  = n! / (n-p)! (car on "enlève" les termes de 1 à n-p)
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-lg text-amber-800">📐 Rappel : La Factorielle</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-amber-900">Par définition : <strong>n! = n × (n-1) × (n-2) × ... × 2 × 1</strong></p>
              <p className="text-amber-800">Par convention : <strong>0! = 1</strong></p>
              <div className="bg-white rounded p-2 mt-2 text-sm">
                Exemples : 3! = 6, 4! = 24, 5! = 120, 6! = 720
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Course de 10 Athlètes</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> 10 athlètes courent. Combien de podiums (1er, 2e, 3e) possibles ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Solution :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>n = 10, p = 3</li>
                  <li>A<sub>10</sub><sup>3</sup> = 10! / (10-3)! = 10! / 7!</li>
                  <li>= (10 × 9 × 8 × 7!) / 7! = 10 × 9 × 8</li>
                </ul>
                <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                  <p className="text-emerald-800 font-bold text-lg">
                    A<sub>10</sub><sup>3</sup> = 720 podiums possibles
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Calculer A<sub>8</sub><sup>3</sup></p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q3_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q3_1: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex3_1')}
                >
                  {showSolution?.ex3_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex3_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> A<sub>8</sub><sup>3</sup> = 8! / 5! = 8 × 7 × 6 = <strong>336</strong>
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Combien de mots de 4 lettres différentes peut-on former avec l'alphabet {`{A, B, C, D, E, F}`}</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q3_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q3_2: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex3_2')}
                >
                  {showSolution?.ex3_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex3_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> A<sub>6</sub><sup>4</sup> = 6! / 2! = 6 × 5 × 4 × 3 = <strong>360 mots</strong>
                    </p>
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

// Page 4: Permutations sans Répétition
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
          <Alert className="border-emerald-200 bg-emerald-50">
            <Calculator className="w-5 h-5 text-emerald-600" />
            <AlertTitle className="text-emerald-800">Définition des Permutations</AlertTitle>
            <AlertDescription className="text-emerald-900">
              On appelle <strong>permutations de n objets distincts</strong> toutes les suites ordonnées de n objets.
            </AlertDescription>
          </Alert>

          <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded-xl p-6 text-center">
            <p className="text-slate-700 mb-2">Formule :</p>
            <div className="bg-white rounded-lg p-4 text-3xl font-mono border-2 border-emerald-300 inline-block px-8">
              P<sub>n</sub> = n!
            </div>
          </div>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-emerald-500">💡</span>
                Comprendre la Permutation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Une permutation est un cas particulier d'arrangement où <strong>p = n</strong> : on prend TOUS les objets et on les arrange.
              </p>
              <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                <p className="text-emerald-800">
                  A<sub>n</sub><sup>n</sup> = n! / (n-n)! = n! / 0! = n! / 1 = <strong>n!</strong>
                </p>
              </div>
              <p className="text-slate-700">
                <strong>En d'autres termes :</strong> De combien de façons peut-on ordonner n objets distincts ?
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 8)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Énoncé :</strong> Combien de manières de placer 8 convives autour d'une table ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Solution :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>n = 8 convives</li>
                  <li>On arrange TOUS les convives → permutation</li>
                  <li>P<sub>8</sub> = 8!</li>
                </ul>
                <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                  <p className="text-emerald-800 font-bold text-lg">
                    P<sub>8</sub> = 8! = 40 320 manières
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-lg text-blue-800">Exemple Simple</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> De combien de façons peut-on ranger 3 livres sur une étagère ?
              </p>
              <div className="bg-white rounded-lg p-4 border">
                <p>P<sub>3</sub> = 3! = 6 façons</p>
                <p className="text-sm text-slate-600 mt-2">
                  Les 6 permutations : ABC, ACB, BAC, BCA, CAB, CBA
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Combien d'anagrammes du mot "MATH" ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q4_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q4_1: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex4_1')}
                >
                  {showSolution?.ex4_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex4_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> P<sub>4</sub> = 4! = <strong>24 anagrammes</strong>
                    </p>
                    <p className="text-sm mt-2">4 lettres distinctes → 4! permutations</p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Une classe de 20 élèves. Combien de façons de les ranger en rang ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q4_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q4_2: e.target.value})}
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex4_2')}
                >
                  {showSolution?.ex4_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex4_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> P<sub>20</sub> = 20! ≈ 2,43 × 10<sup>18</sup> façons
                    </p>
                    <p className="text-sm mt-2">C'est un nombre astronomique !</p>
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

// Page 5: Permutations avec Répétition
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
          <Alert className="border-purple-200 bg-purple-50">
            <Calculator className="w-5 h-5 text-purple-600" />
            <AlertTitle className="text-purple-800">Permutations avec Répétition</AlertTitle>
            <AlertDescription className="text-purple-900">
              S'il existe plusieurs répétitions d'un même objet parmi les n objets, le nombre de permutations doit être rapporté aux nombres de permutations des objets identiques.
            </AlertDescription>
          </Alert>

          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 text-center">
            <p className="text-slate-700 mb-2">Formule :</p>
            <div className="bg-white rounded-lg p-4 text-2xl font-mono border-2 border-purple-300 inline-block px-6">
              P<sub>n</sub> = n! / k!
            </div>
          </div>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-purple-500">💡</span>
                Comprendre la Formule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Si k objets sont identiques, permuter ces k objets entre eux ne change pas le résultat.
              </p>
              <p className="text-slate-700">
                On divise donc par k! pour éliminer les permutations "invisibles".
              </p>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <p className="text-purple-800">
                  <strong>Formule générale :</strong> Si on a k<sub>1</sub> objets de type 1, k<sub>2</sub> objets de type 2, etc.
                </p>
                <p className="text-purple-900 mt-2 font-mono text-center">
                  P = n! / (k<sub>1</sub>! × k<sub>2</sub>! × ...)
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 9)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Énoncé :</strong> Combien d'anagrammes du mot "INSTITUTIONNEL" ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Analyse :</strong></p>
                <p className="text-slate-700">Le mot a 13 lettres avec répétitions :</p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>I : 3 fois</li>
                  <li>N : 2 fois</li>
                  <li>T : 3 fois</li>
                  <li>O : 1 fois</li>
                  <li>S : 1 fois</li>
                  <li>U : 1 fois</li>
                  <li>E : 1 fois</li>
                  <li>L : 1 fois</li>
                </ul>
                <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                  <p className="text-emerald-800 font-bold">
                    P = 13! / (3! × 2! × 3!) = 86 486 400 anagrammes
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-lg text-blue-800">Exemple Simple : MOT "ABA"</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Situation :</strong> Combien d'anagrammes de "ABA" ?
              </p>
              <div className="bg-white rounded-lg p-4 border">
                <p>n = 3 lettres, A répété 2 fois</p>
                <p className="font-mono mt-2">P = 3! / 2! = 6 / 2 = 3</p>
                <p className="text-sm text-slate-600 mt-2">
                  Les 3 anagrammes : AAB, ABA, BAA
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Combien d'anagrammes du mot "MISSISSIPPI" ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q5_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q5_1: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex5_1')}
                >
                  {showSolution?.ex5_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex5_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> 11! / (4! × 4! × 2!) = <strong>34 650 anagrammes</strong>
                    </p>
                    <p className="text-sm mt-2">
                      11 lettres : M(1), I(4), S(4), P(2)
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Combien d'anagrammes du mot "BANANE" ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q5_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q5_2: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex5_2')}
                >
                  {showSolution?.ex5_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex5_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> 6! / (2! × 2!) = 720 / 4 = <strong>180 anagrammes</strong>
                    </p>
                    <p className="text-sm mt-2">
                      6 lettres : B(1), A(2), N(2), E(1)
                    </p>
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

// Page 6: Combinaisons sans Remise
function Page6({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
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
            <Calculator className="w-5 h-5 text-cyan-600" />
            <AlertTitle className="text-cyan-800">Définition des Combinaisons</AlertTitle>
            <AlertDescription className="text-cyan-900">
              On appelle <strong>combinaisons de p objets</strong> tout ensemble de p objets pris parmi n <strong>sans remise</strong> (disposition non ordonnée).
            </AlertDescription>
          </Alert>

          <div className="bg-gradient-to-r from-cyan-100 to-blue-100 rounded-xl p-6 text-center">
            <p className="text-slate-700 mb-2">Formule :</p>
            <div className="bg-white rounded-lg p-4 text-2xl font-mono border-2 border-cyan-300 inline-block px-6">
              C<sub>n</sub><sup>p</sup> = n! / (p! × (n-p)!)
            </div>
          </div>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-cyan-500">🔑</span>
                Point Clé : L'Ordre Ne Compte PAS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Dans une combinaison, <strong>l'ordre n'a pas d'importance</strong>. 
              </p>
              <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-200">
                <p className="text-cyan-800">
                  {`{A, B, C}`} = {`{C, B, A}`} → C'est la MÊME combinaison
                </p>
              </div>
              <p className="text-slate-700 mt-4">
                <strong>Relation avec les arrangements :</strong>
              </p>
              <p className="text-slate-600">
                Une combinaison correspond à p! arrangements (car p objets peuvent être ordonnés de p! façons)
              </p>
              <div className="bg-white rounded-lg p-3 border">
                <p className="font-mono text-center">
                  C<sub>n</sub><sup>p</sup> = A<sub>n</sub><sup>p</sup> / p!
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 11)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Énoncé :</strong> Combien d'équipes de Football peut-on former avec 20 joueurs ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Solution :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>n = 20 joueurs</li>
                  <li>p = 11 joueurs par équipe</li>
                  <li>L'ordre ne compte pas → combinaison</li>
                </ul>
                <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                  <p className="text-emerald-800">
                    C<sub>20</sub><sup>11</sup> = 20! / (11! × 9!) = <strong>167 960 équipes</strong>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Calculer C<sub>10</sub><sup>3</sup></p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q6_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q6_1: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex6_1')}
                >
                  {showSolution?.ex6_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex6_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> C<sub>10</sub><sup>3</sup> = 10! / (3! × 7!) = (10×9×8)/(3×2×1) = <strong>120</strong>
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Un jeu de 52 cartes. Combien de mains de 5 cartes ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q6_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q6_2: e.target.value})}
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex6_2')}
                >
                  {showSolution?.ex6_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex6_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> C<sub>52</sub><sup>5</sup> = 2 598 960 mains possibles
                    </p>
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

// Page 7: Combinaisons avec Remise
function Page7({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-pink-200 bg-pink-50">
            <Calculator className="w-5 h-5 text-pink-600" />
            <AlertTitle className="text-pink-800">Combinaisons avec Remise</AlertTitle>
            <AlertDescription className="text-pink-900">
              Le nombre de combinaisons de p objets pris parmi n <strong>avec remise</strong> est noté K<sub>n</sub><sup>p</sup>.
            </AlertDescription>
          </Alert>

          <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl p-6 text-center">
            <p className="text-slate-700 mb-2">Formule :</p>
            <div className="bg-white rounded-lg p-4 text-2xl font-mono border-2 border-pink-300 inline-block px-6">
              K<sub>n</sub><sup>p</sup> = (n+p-1)! / (p! × (n-1)!)
            </div>
          </div>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-pink-500">💡</span>
                Comprendre avec un Exemple
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                <strong>Exemple :</strong> Choisir 3 boules parmi 5 couleurs, avec remise.
              </p>
              <p className="text-slate-700">
                On peut choisir plusieurs fois la même couleur. L'ordre ne compte pas.
              </p>
              <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
                <p className="text-pink-800">
                  K<sub>5</sub><sup>3</sup> = (5+3-1)! / (3! × 4!) = 7! / (3! × 4!) = <strong>35 combinaisons</strong>
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 12)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Énoncé :</strong> Combien d'ensembles à 3 lettres à partir d'un alphabet à 5 lettres peut-on former avec remise ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Solution :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>n = 5 lettres</li>
                  <li>p = 3 lettres à choisir</li>
                  <li>Avec remise, ordre ne compte pas</li>
                </ul>
                <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                  <p className="text-emerald-800">
                    K<sub>5</sub><sup>3</sup> = 7! / (3! × 4!) = <strong>35 ensembles</strong>
                  </p>
                </div>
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
                <p className="font-medium">Une boulangerie propose 4 types de viennoiseries. Combien de choix de 6 viennoiseries (avec remise) ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q7_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q7_1: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex7_1')}
                >
                  {showSolution?.ex7_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex7_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> K<sub>4</sub><sup>6</sup> = 9! / (6! × 3!) = <strong>84 choix possibles</strong>
                    </p>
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

// Page 8: Propriétés des Combinaisons
function Page8({ showSolution, toggleSolution, userAnswers, setUserAnswers }: any) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Alert className="border-indigo-200 bg-indigo-50">
            <Calculator className="w-5 h-5 text-indigo-600" />
            <AlertTitle className="text-indigo-800">Propriétés Fondamentales des Combinaisons</AlertTitle>
          </Alert>

          <div className="grid gap-4">
            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50">
                <CardTitle className="text-base">Propriété 1</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="bg-white rounded-lg p-4 border text-center font-mono text-lg">
                  C<sub>n</sub><sup>0</sup> = C<sub>n</sub><sup>n</sup> = 1
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Il y a une seule façon de choisir 0 objet ou de choisir tous les objets.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50">
                <CardTitle className="text-base">Propriété 2</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="bg-white rounded-lg p-4 border text-center font-mono text-lg">
                  C<sub>n</sub><sup>1</sup> = C<sub>n</sub><sup>n-1</sup> = n
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Il y a n façons de choisir 1 objet parmi n.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200">
              <CardHeader className="bg-slate-50">
                <CardTitle className="text-base">Propriété 3 - Symétrie</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="bg-white rounded-lg p-4 border text-center font-mono text-lg">
                  C<sub>n</sub><sup>k</sup> = C<sub>n</sub><sup>n-k</sup>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Choisir k objets parmi n équivaut à en exclure n-k.
                </p>
              </CardContent>
            </Card>

            <Card className="border-amber-200">
              <CardHeader className="bg-amber-50">
                <CardTitle className="text-base text-amber-800">Propriété 4 - Formule de Pascal</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="bg-white rounded-lg p-4 border text-center font-mono text-lg">
                  C<sub>n-1</sub><sup>p-1</sup> + C<sub>n-1</sub><sup>p</sup> = C<sub>n</sub><sup>p</sup>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Cette propriété permet de construire le Triangle de Pascal !
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader className="bg-blue-50">
                <CardTitle className="text-base text-blue-800">Propriété 5 - Binôme de Newton</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="bg-white rounded-lg p-4 border text-center font-mono text-lg">
                  (a + b)<sup>n</sup> = Σ<sub>k=0</sub><sup>n</sup> C<sub>n</sub><sup>k</sup> a<sup>k</sup> b<sup>n-k</sup>
                </div>
                <p className="text-sm text-slate-600 mt-2">
                  Développement du binôme avec les coefficients binomiaux.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Triangle de Pascal</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="overflow-x-auto">
                <table className="mx-auto text-center">
                  <tbody>
                    <tr><td className="p-2">1</td></tr>
                    <tr><td className="p-2">1 1</td></tr>
                    <tr><td className="p-2">1 2 1</td></tr>
                    <tr><td className="p-2">1 3 3 1</td></tr>
                    <tr><td className="p-2">1 4 6 4 1</td></tr>
                    <tr><td className="p-2">1 5 10 10 5 1</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-600 mt-4">
                Chaque nombre est la somme des deux nombres au-dessus (Formule de Pascal).
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-200">
            <CardHeader className="bg-blue-50">
              <CardTitle className="text-lg text-blue-800">Exemple : Binôme de Newton</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="font-mono">(a + b)³ = C₃⁰a³b⁰ + C₃¹a²b¹ + C₃²a¹b² + C₃³a⁰b³</p>
              <p className="font-mono mt-2">= 1·a³ + 3·a²b + 3·ab² + 1·b³</p>
              <p className="font-mono mt-2 font-bold">= a³ + 3a²b + 3ab² + b³</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Développer (x + 2)⁴ avec le binôme de Newton</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex8_1')}
                >
                  {showSolution?.ex8_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex8_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800 font-mono">
                      (x + 2)⁴ = x⁴ + 8x³ + 24x² + 32x + 16
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Vérifier que C₇³ + C₇⁴ = C₈⁴</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex8_2')}
                >
                  {showSolution?.ex8_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex8_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      C₇³ = 35, C₇⁴ = 35, C₈⁴ = 70
                    </p>
                    <p className="text-sm mt-1">35 + 35 = 70 ✓</p>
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
