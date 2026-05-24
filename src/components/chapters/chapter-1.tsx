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
import { Latex, Equation, Formula, DefinitionBox, PropertyBox, Calculation, M, D } from '@/components/ui/latex'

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
                      <li><strong>Ordre important :</strong> <M>{`ABC \\neq BAC`}</M></li>
                      <li><strong>Ordre non important :</strong> <M>{`\\{A,B,C\\} = \\{B,A,C\\}`}</M></li>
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
                <p>L'équipe {"{Alice, Bob, Charlie}"} = {"{Charlie, Alice, Bob}"}</p>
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
                        <strong>Réponse :</strong> L'ordre NE compte PAS pour une main de cartes. {"{As♥, Roi♠, Dame♦}"} est la même main que {"{Dame♦, As♥, Roi♠}"}. 
                        C'est une <strong>combinaison sans remise</strong>.
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="font-medium">Question 2 : On forme un mot de 3 lettres avec l'alphabet {"{A, B, C}"}. Peut-on utiliser la même lettre plusieurs fois ?</p>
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
                        C'est un <strong>arrangement avec répétition</strong>. Le nombre de mots est <M>{`3^3 = 27`}</M>.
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
            title="Définition des Arrangements"
            formula="A_n^p"
            explanation="Soit un ensemble E de n objets. On appelle arrangements de p objets toutes les suites ordonnées de p objets pris parmi les n objets."
          />

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-amber-500">📝</span>
                Notation et Conditions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Le nombre d'arrangements de p objets parmi n est noté :
              </p>
              <Equation>{`A_n^p`}</Equation>

              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-emerald-50 border-emerald-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-emerald-800">Conditions Nécessaires</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-emerald-900">
                      <li>✓ <M>{`1 \\leq p \\leq n`}</M> (on ne peut pas prendre plus d'objets qu'il n'y en a)</li>
                      <li>✓ <M>{`(n, p) \\in \\mathbb{N}^{*2}`}</M> (n et p sont des entiers naturels non nuls)</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-red-50 border-red-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base text-red-800">Cas Impossible</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-red-900">
                      Si <M>{`n < p`}</M>, alors <M>{`A_n^p = 0`}</M>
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
              <Equation>{`(A, B) \\neq (B, A) \\text{ → Ce sont 2 arrangements différents}`}</Equation>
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
                  <li><M>{`n = 10`}</M> athlètes</li>
                  <li><M>{`p = 3`}</M> places sur le podium</li>
                  <li>L'ordre compte : être 1er ≠ être 2e</li>
                </ul>
                <p className="text-emerald-700 font-medium">
                  → C'est un arrangement <M>{`A_{10}^3`}</M>
                </p>
              </div>
              
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800">
                  <strong>Intuition :</strong> Pour le 1er rang : 10 choix possibles. Pour le 2e rang : 9 choix restants. Pour le 3e rang : 8 choix restants.
                </p>
                <p className="text-amber-900 font-bold mt-2">
                  <M>{`\\text{Total} = 10 \\times 9 \\times 8 = 720 \\text{ podiums possibles}`}</M>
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
                  <li><M>{`n = 10`}</M> chiffres (0,1,2,3,4,5,6,7,8,9)</li>
                  <li><M>{`p = 4`}</M> positions</li>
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
                <p className="font-medium">Question 1 : On a 5 lettres {"{A, B, C, D, E}"}. Combien de mots de 3 lettres différentes peut-on former si l'ordre compte ?</p>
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
                      <strong>Explication :</strong> C'est un arrangement <M>{`A_5^3 = 5 \\times 4 \\times 3 = 60`}</M>
                    </p>
                    <p className="text-xs mt-1 text-emerald-600">
                      5 choix pour la 1ère lettre, puis 4 pour la 2e, puis 3 pour la 3e.
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Peut-on calculer <M>{`A_3^5`}</M> ? Expliquez.</p>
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
                      <strong>Réponse :</strong> <M>{`A_3^5 = 0`}</M>
                    </p>
                    <p className="text-sm mt-2">
                      <strong>Explication :</strong> <M>{`n = 3`}</M> et <M>{`p = 5`}</M>. Comme <M>{`n < p`}</M> (<M>{`3 < 5`}</M>), il est impossible de choisir 5 objets parmi 3. Par définition, le résultat est 0.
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
            title="Arrangements avec Répétition"
            formula="A_n^p = n^p"
            explanation="Lorsqu'un objet peut être observé plusieurs fois, le nombre d'arrangements avec répétition est n puissance p."
          />

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-purple-500">🤔</span>
                Pourquoi <M>{`n^p`}</M> ?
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
              <PropertyBox title="Calcul Total" formula="n \\times n \\times n \\times \\cdots \\times n = n^p" />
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
                <strong>Énoncé :</strong> Soit <M>{`E = \\{a, b, c, d\\}`}</M>, combien de mots de 3 lettres peut-on former à partir des éléments de E ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Solution pas à pas :</strong></p>
                <ul className="list-disc list-inside space-y-2 text-slate-700">
                  <li><M>{`n = 4`}</M> lettres disponibles (a, b, c, d)</li>
                  <li><M>{`p = 3`}</M> positions à remplir</li>
                  <li>On peut répéter les lettres → arrangement avec répétition</li>
                </ul>
                
                <Calculation 
                  steps={[
                    `A_4^3 = 4^3`,
                    `= 4 \\times 4 \\times 4`
                  ]}
                  result="= 64 \\text{ mots}"
                />
                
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
                  <li><M>{`n = 10`}</M> chiffres (0-9)</li>
                  <li><M>{`p = 4`}</M> positions</li>
                  <li>Avec répétition (1111 est possible)</li>
                </ul>
                <div className="bg-blue-50 rounded-lg p-3 mt-3 border border-blue-200">
                  <p className="text-blue-800 text-center">
                    <M>{`10^4 = 10\\,000 \\text{ codes PIN}`}</M>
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
                      <strong>Réponse :</strong> <M>{`26^6 = 308\\,915\\,776`}</M> mots de passe
                    </p>
                    <p className="text-sm mt-2">
                      <M>{`n = 26`}</M> lettres, <M>{`p = 6`}</M> positions. <M>{`A_{26}^6 = 26^6`}</M>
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
                      <strong>Réponse :</strong> <M>{`6^3 = 216`}</M> résultats possibles
                    </p>
                    <p className="text-sm mt-2">
                      <M>{`n = 6`}</M> faces du dé, <M>{`p = 3`}</M> lancers. Chaque lancer a 6 issues possibles.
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
            title="Arrangements sans Répétition"
            formula="A_n^p = \\frac{n!}{(n-p)!}"
            explanation="Lorsque chaque objet ne peut être observé qu'une seule fois, le nombre d'arrangements sans répétition est le quotient de n! par (n-p)!."
          />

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
                <li><strong>1ère position :</strong> <M>{`n`}</M> choix possibles</li>
                <li><strong>2ème position :</strong> <M>{`n-1`}</M> choix possibles</li>
                <li><strong>3ème position :</strong> <M>{`n-2`}</M> choix possibles</li>
                <li>...</li>
                <li><strong>pème position :</strong> <M>{`n-p+1`}</M> choix possibles</li>
              </ul>
              
              <Calculation 
                steps={[
                  `A_n^p = n \\times (n-1) \\times (n-2) \\times \\cdots \\times (n-p+1)`,
                  `= \\frac{n!}{(n-p)!}`
                ]}
                result="= \\frac{n!}{(n-p)!}"
              />
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-lg text-amber-800">📌 Rappel : La Factorielle</CardTitle>
            </CardHeader>
            <CardContent>
              <Equation>{`n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1`}</Equation>
              <p className="text-amber-900 mt-2">
                Par convention : <M>{`0! = 1`}</M>
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                <div className="bg-white rounded p-2 border"><M>{`0! = 1`}</M></div>
                <div className="bg-white rounded p-2 border"><M>{`1! = 1`}</M></div>
                <div className="bg-white rounded p-2 border"><M>{`2! = 2`}</M></div>
                <div className="bg-white rounded p-2 border"><M>{`3! = 6`}</M></div>
                <div className="bg-white rounded p-2 border"><M>{`4! = 24`}</M></div>
                <div className="bg-white rounded p-2 border"><M>{`5! = 120`}</M></div>
                <div className="bg-white rounded p-2 border"><M>{`6! = 720`}</M></div>
                <div className="bg-white rounded p-2 border"><M>{`7! = 5040`}</M></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple du Cours (Page 7)</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Énoncé :</strong> Combien de mots de 4 lettres différentes avec l'alphabet {"{A, B, C, D, E, F}"} ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Analyse :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li><M>{`n = 6`}</M> lettres disponibles</li>
                  <li><M>{`p = 4`}</M> positions à remplir</li>
                  <li>Lettres différentes → sans répétition</li>
                  <li>L'ordre compte → arrangement</li>
                </ul>
                
                <Calculation 
                  steps={[
                    `A_6^4 = \\frac{6!}{(6-4)!} = \\frac{6!}{2!}`,
                    `= \\frac{720}{2}`,
                    `= 6 \\times 5 \\times 4 \\times 3`
                  ]}
                  result="= 360 \\text{ mots}"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices : Arrangements sans Répétition</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : Calculer <M>{`A_8^3`}</M></p>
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
                  {showSolution?.ex3_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex3_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex3_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`A_8^3 = 336`}</M>
                    </p>
                    <div className="text-sm mt-2">
                      <M>{`A_8^3 = \\frac{8!}{(8-3)!} = \\frac{8!}{5!} = 8 \\times 7 \\times 6 = 336`}</M>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Dans une classe de 20 élèves, on veut élire un président, un vice-président et un trésorier. Combien de bureaux possibles ?</p>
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
                  {showSolution?.ex3_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex3_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex3_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`A_{20}^3 = 6840`}</M> bureaux possibles
                    </p>
                    <div className="text-sm mt-2">
                      <M>{`A_{20}^3 = 20 \\times 19 \\times 18 = 6840`}</M>
                    </div>
                    <p className="text-xs mt-1 text-emerald-600">
                      L'ordre compte car les postes sont différents (président ≠ vice-président).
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
            title="Permutations sans Répétition"
            formula="P_n = n!"
            explanation="Une permutation est un arrangement où l'on prend TOUS les objets (p = n). C'est une réorganisation complète de l'ensemble."
          />

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-amber-500">🔑</span>
                Relation avec les Arrangements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Une permutation est un cas particulier d'arrangement où <M>{`p = n`}</M> :
              </p>
              
              <Calculation 
                steps={[
                  `P_n = A_n^n = \\frac{n!}{(n-n)!} = \\frac{n!}{0!}`
                ]}
                result="= n!"
              />
              
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-blue-800">
                  <strong>Exemple :</strong> Avec 3 objets {"{A, B, C}"}, combien de façons de les ordonner ?
                </p>
                <p className="mt-2 text-center font-mono text-lg">
                  <M>{`P_3 = 3! = 6`}</M>
                </p>
                <p className="text-sm text-blue-700 mt-2">
                  Les 6 permutations : ABC, ACB, BAC, BCA, CAB, CBA
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Anagrammes</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Question :</strong> Combien d'anagrammes du mot "MATH" ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Analyse :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>4 lettres différentes (M, A, T, H)</li>
                  <li>On utilise toutes les lettres</li>
                  <li>L'ordre compte</li>
                </ul>
                
                <div className="bg-amber-50 rounded-lg p-4 border border-amber-200 text-center">
                  <M displayMode>{`P_4 = 4! = 24 \\text{ anagrammes}`}</M>
                </div>
                
                <p className="text-sm text-slate-600">
                  Exemples : MATH, MAHT, MTAH, MTHA, ...
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices : Permutations</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : Combien de façons d'asseoir 5 personnes sur un banc ?</p>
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
                  {showSolution?.ex4_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex4_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex4_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`P_5 = 5! = 120`}</M> façons
                    </p>
                    <p className="text-sm mt-2">
                      C'est une permutation de 5 objets (les 5 personnes).
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Combien d'anagrammes du mot "PROBA" ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q4_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q4_2: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex4_2')}
                >
                  {showSolution?.ex4_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex4_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex4_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`P_5 = 5! = 120`}</M> anagrammes
                    </p>
                    <p className="text-sm mt-2">
                      5 lettres différentes, on les permute toutes.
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

// Page 5: Permutations avec Répétition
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
            title="Permutations avec Répétition"
            formula="P_n^{(n_1, n_2, \\ldots, n_k)} = \\frac{n!}{n_1! \\times n_2! \\times \\cdots \\times n_k!}"
            explanation="Quand certains objets sont identiques, on divise par les factorielles des répétitions. Si on a n objets dont n₁ objets de type 1, n₂ objets de type 2, etc."
          />

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-purple-500">🤔</span>
                Comprendre la Formule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Si des objets sont <strong>identiques</strong>, les permuter entre eux ne crée pas de nouvelle disposition.
              </p>
              
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <p className="text-purple-800 font-medium mb-2">Exemple : Mot "ABA"</p>
                <p className="text-purple-700">
                  Sans correction : <M>{`3! = 6`}</M> permutations
                </p>
                <p className="text-purple-700">
                  Mais A₁BA₂ = A₂BA₁ (les A sont identiques)
                </p>
                <p className="text-purple-800 font-medium mt-2">
                  Avec correction : <M>{`\\frac{3!}{2!} = 3`}</M> permutations uniques
                </p>
              </div>
              
              <div className="bg-white rounded-lg p-4 border">
                <p className="font-medium mb-2">Les 3 permutations uniques de "ABA" :</p>
                <div className="flex gap-4 justify-center font-mono text-lg">
                  <span className="bg-slate-100 px-3 py-1 rounded">AAB</span>
                  <span className="bg-slate-100 px-3 py-1 rounded">ABA</span>
                  <span className="bg-slate-100 px-3 py-1 rounded">BAA</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Anagrammes de "BANANE"</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Question :</strong> Combien d'anagrammes du mot "BANANE" ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Analyse des lettres :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li>6 lettres au total : <M>{`n = 6`}</M></li>
                  <li>3 A : <M>{`n_1 = 3`}</M></li>
                  <li>2 N : <M>{`n_2 = 2`}</M></li>
                  <li>1 B : <M>{`n_3 = 1`}</M></li>
                  <li>1 E : <M>{`n_4 = 1`}</M></li>
                </ul>
                
                <Calculation 
                  steps={[
                    `P = \\frac{6!}{3! \\times 2! \\times 1! \\times 1!}`,
                    `= \\frac{720}{6 \\times 2 \\times 1 \\times 1}`
                  ]}
                  result="= 60 \\text{ anagrammes}"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices : Permutations avec Répétition</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : Combien d'anagrammes du mot "MISSISSIPPI" ?</p>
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
                  {showSolution?.ex5_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex5_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex5_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`\\frac{11!}{4! \\times 4! \\times 2!} = 34\\,650`}</M> anagrammes
                    </p>
                    <p className="text-sm mt-2">
                      11 lettres : 1 M, 4 I, 4 S, 2 P
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Combien de façons d'aligner 3 boules rouges identiques et 2 boules bleues identiques ?</p>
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
                  {showSolution?.ex5_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex5_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex5_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`\\frac{5!}{3! \\times 2!} = 10`}</M> façons
                    </p>
                    <p className="text-sm mt-2">
                      5 boules : 3 rouges (identiques), 2 bleues (identiques)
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
function Page6({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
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
            title="Combinaisons sans Remise"
            formula="C_n^p = \\binom{n}{p} = \\frac{n!}{p!(n-p)!}"
            explanation="Une combinaison est une sélection de p objets parmi n où l'ORDRE NE COMPTE PAS. On note aussi cela avec le coefficient binomial."
          />

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-blue-500">🔑</span>
                Relation Arrangement ↔ Combinaison
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700">
                Pour passer de l'arrangement à la combinaison, on divise par <M>{`p!`}</M> :
              </p>
              
              <Calculation 
                steps={[
                  `C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}`
                ]}
                result="= \\binom{n}{p}"
              />
              
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <p className="text-amber-800">
                  <strong>Pourquoi diviser par p! ?</strong>
                </p>
                <p className="text-sm text-amber-700 mt-2">
                  Pour p objets, il y a <M>{`p!`}</M> façons de les ordonner. 
                  Comme l'ordre ne compte pas en combinaison, chaque combinaison compte p! fois dans l'arrangement.
                </p>
              </div>
            </CardContent>
          </Card>

          <PropertyBox title="Cas Partuliers Importants" formula="">
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-white rounded p-2 border text-center">
                <M>{`\\binom{n}{0} = 1`}</M>
              </div>
              <div className="bg-white rounded p-2 border text-center">
                <M>{`\\binom{n}{n} = 1`}</M>
              </div>
              <div className="bg-white rounded p-2 border text-center">
                <M>{`\\binom{n}{1} = n`}</M>
              </div>
              <div className="bg-white rounded p-2 border text-center">
                <M>{`\\binom{n}{p} = \\binom{n}{n-p}`}</M>
              </div>
            </div>
          </PropertyBox>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Loto</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Question :</strong> Au loto, on tire 5 numéros parmi 49. Combien de combinaisons possibles ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Analyse :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li><M>{`n = 49`}</M> numéros</li>
                  <li><M>{`p = 5`}</M> numéros à choisir</li>
                  <li>L'ordre ne compte pas</li>
                  <li>Sans remise</li>
                </ul>
                
                <Calculation 
                  steps={[
                    `\\binom{49}{5} = \\frac{49!}{5! \\times 44!}`,
                    `= \\frac{49 \\times 48 \\times 47 \\times 46 \\times 45}{5 \\times 4 \\times 3 \\times 2 \\times 1}`
                  ]}
                  result="= 1\\,906\\,884 \\text{ combinaisons}"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices : Combinaisons</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : Calculer <M>{`\\binom{10}{3}`}</M></p>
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
                  {showSolution?.ex6_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex6_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex6_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`\\binom{10}{3} = 120`}</M>
                    </p>
                    <div className="text-sm mt-2">
                      <M>{`\\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120`}</M>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Dans un jeu de 52 cartes, combien de mains de 5 cartes possibles ?</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q6_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q6_2: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex6_2')}
                >
                  {showSolution?.ex6_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex6_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex6_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`\\binom{52}{5} = 2\\,598\\,960`}</M> mains possibles
                    </p>
                    <div className="text-sm mt-2">
                      <M>{`\\binom{52}{5} = \\frac{52!}{5! \\times 47!}`}</M>
                    </div>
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
function Page7({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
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
            title="Combinaisons avec Remise"
            formula="K_n^p = \\binom{n+p-1}{p} = \\frac{(n+p-1)!}{p!(n-1)!}"
            explanation="Une combinaison avec remise permet de choisir p objets parmi n, où chaque objet peut être choisi plusieurs fois et l'ordre ne compte pas."
          />

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-purple-500">🔑</span>
                Formule Équivalente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Equation>{`K_n^p = \\binom{n+p-1}{n-1}`}</Equation>
              
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <p className="text-purple-800">
                  <strong>💡 Astuce :</strong> Les combinaisons avec remise correspondent au nombre de façons de placer p objets identiques dans n boîtes.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Glaces</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <p className="text-slate-700">
                <strong>Question :</strong> Une glacier propose 4 parfums. Combien de façons de choisir 3 boules de glace ?
              </p>
              
              <div className="bg-white rounded-lg p-4 border space-y-3">
                <p><strong>Analyse :</strong></p>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  <li><M>{`n = 4`}</M> parfums disponibles</li>
                  <li><M>{`p = 3`}</M> boules à choisir</li>
                  <li>On peut prendre plusieurs fois le même parfum</li>
                  <li>L'ordre ne compte pas</li>
                </ul>
                
                <Calculation 
                  steps={[
                    `K_4^3 = \\binom{4+3-1}{3} = \\binom{6}{3}`,
                    `= \\frac{6!}{3! \\times 3!}`
                  ]}
                  result="= 20 \\text{ façons}"
                />
                
                <p className="text-sm text-slate-600">
                  Exemples : (Vanille, Vanille, Vanille), (Chocolat, Fraise, Fraise), ...
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices : Combinaisons avec Remise</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : Calculer <M>{`K_5^3`}</M></p>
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
                  {showSolution?.ex7_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex7_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex7_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`K_5^3 = \\binom{7}{3} = 35`}</M>
                    </p>
                    <div className="text-sm mt-2">
                      <M>{`K_5^3 = \\binom{5+3-1}{3} = \\binom{7}{3} = 35`}</M>
                    </div>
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
function Page8({ showSolution, toggleSolution, userAnswers, setUserAnswers }: { showSolution: Record<string, boolean>; toggleSolution: (key: string) => void; userAnswers: Record<string, string>; setUserAnswers: (answers: Record<string, string>) => void }) {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="explication">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="explication"><BookOpen className="w-4 h-4 mr-2" />Explication</TabsTrigger>
          <TabsTrigger value="exemple"><Lightbulb className="w-4 h-4 mr-2" />Exemples</TabsTrigger>
          <TabsTrigger value="exercice"><Pencil className="w-4 h-4 mr-2" />Exercice</TabsTrigger>
        </TabsList>

        <TabsContent value="explication" className="space-y-4 mt-4">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="text-amber-500">📐</span>
                Propriétés Fondamentales des Combinaisons
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <PropertyBox title="1. Symétrie" formula="\\binom{n}{p} = \\binom{n}{n-p}" />
              
              <PropertyBox title="2. Triangle de Pascal" formula="\\binom{n}{p} + \\binom{n}{p+1} = \\binom{n+1}{p+1}" />
              
              <PropertyBox title="3. Formule du Binôme de Newton" formula="(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k" />

              <Card className="bg-blue-50 border-blue-200">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base text-blue-800">Cas particulier : <M>{`a = b = 1`}</M></CardTitle>
                </CardHeader>
                <CardContent>
                  <Equation>{`\\sum_{k=0}^{n} \\binom{n}{k} = 2^n`}</Equation>
                  <p className="text-sm text-blue-700 mt-2">
                    La somme des coefficients binomiaux d'une ligne du triangle de Pascal vaut <M>{`2^n`}</M>.
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50">
            <CardHeader>
              <CardTitle className="text-lg text-purple-800">🔢 Triangle de Pascal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="text-center space-y-1 font-mono">
                  <div><M>{`n=0: \\quad \\binom{0}{0}`}</M></div>
                  <div><M>{`n=1: \\quad \\binom{1}{0} \\quad \\binom{1}{1}`}</M></div>
                  <div><M>{`n=2: \\quad \\binom{2}{0} \\quad \\binom{2}{1} \\quad \\binom{2}{2}`}</M></div>
                  <div><M>{`n=3: \\quad \\binom{3}{0} \\quad \\binom{3}{1} \\quad \\binom{3}{2} \\quad \\binom{3}{3}`}</M></div>
                </div>
              </div>
              <div className="mt-4 bg-white rounded-lg p-3 border text-center">
                <p className="text-sm text-purple-700 mb-2">Valeurs numériques :</p>
                <div className="space-y-1 text-sm">
                  <div>n=0: 1</div>
                  <div>n=1: 1  1</div>
                  <div>n=2: 1  2  1</div>
                  <div>n=3: 1  3  3  1</div>
                  <div>n=4: 1  4  6  4  1</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exemple" className="space-y-4 mt-4">
          <Card className="border-emerald-200">
            <CardHeader className="bg-emerald-50">
              <CardTitle className="text-lg text-emerald-800">Exemple : Développement de <M>{`(a+b)^3`}</M></CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <Calculation 
                steps={[
                  `(a+b)^3 = \\binom{3}{0}a^3b^0 + \\binom{3}{1}a^2b^1 + \\binom{3}{2}a^1b^2 + \\binom{3}{3}a^0b^3`,
                  `= 1 \\cdot a^3 + 3 \\cdot a^2b + 3 \\cdot ab^2 + 1 \\cdot b^3`
                ]}
                result="= a^3 + 3a^2b + 3ab^2 + b^3"
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exercice" className="space-y-4 mt-4">
          <Card className="border-amber-200">
            <CardHeader className="bg-amber-50">
              <CardTitle className="text-lg text-amber-800">Exercices : Propriétés</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 1 : Calculer <M>{`\\binom{100}{98}`}</M> sans calculer de grandes factorielles.</p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q8_1 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q8_1: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex8_1')}
                >
                  {showSolution?.ex8_1 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex8_1 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex8_1 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`\\binom{100}{98} = \\binom{100}{2} = 4950`}</M>
                    </p>
                    <p className="text-sm mt-2">
                      Par symétrie : <M>{`\\binom{n}{p} = \\binom{n}{n-p}`}</M>
                    </p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="font-medium">Question 2 : Calculer <M>{`\\sum_{k=0}^{10} \\binom{10}{k}`}</M></p>
                <div className="mt-3">
                  <Input 
                    placeholder="Votre réponse"
                    value={userAnswers?.q8_2 || ''}
                    onChange={(e) => setUserAnswers({...userAnswers, q8_2: e.target.value})}
                    type="number"
                  />
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={() => toggleSolution('ex8_2')}
                >
                  {showSolution?.ex8_2 ? <ChevronUp className="w-4 h-4 mr-1" /> : <ChevronDown className="w-4 h-4 mr-1" />}
                  {showSolution?.ex8_2 ? 'Masquer' : 'Voir la solution'}
                </Button>
                {showSolution?.ex8_2 && (
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg overflow-x-auto">
                    <p className="text-emerald-800">
                      <strong>Réponse :</strong> <M>{`2^{10} = 1024`}</M>
                    </p>
                    <p className="text-sm mt-2">
                      Par la formule du binôme avec <M>{`a = b = 1`}</M>.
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
