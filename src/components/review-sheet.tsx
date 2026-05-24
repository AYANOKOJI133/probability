'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, BookOpen, Calculator, FileText, Lightbulb } from 'lucide-react'
import { Formula, Math, Sub, Sup, Frac, Sqrt, Combination, Arrangement, Permutation, Prob, ProbCond, Union, Inter, EmptySet, Omega, Leq, Geq, Approx, Times, Expected, Variance, StdDev, NormalDist, Binomial, PoissonDist, Geometric, Exponential, Bernoulli, Alpha, Lambda, Sigma, Pi, Sum } from '@/components/ui/math'

interface ReviewSheetProps {
  onBack: () => void
}

export function ReviewSheet({ onBack }: ReviewSheetProps) {
  const [activeSection, setActiveSection] = useState('combinatoire')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Retour aux chapitres
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-slate-800 text-xl">📋 Fiche de Révision Complète</h1>
              <p className="text-sm text-slate-500">Toutes les formules essentielles pour réussir l'examen</p>
            </div>
            <div className="w-32"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Tabs value={activeSection} onValueChange={setActiveSection}>
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="combinatoire">Analyse Combinatoire</TabsTrigger>
            <TabsTrigger value="ensembles">Ensembles</TabsTrigger>
            <TabsTrigger value="proba">Probabilités</TabsTrigger>
            <TabsTrigger value="conditionnel">Conditionnement</TabsTrigger>
            <TabsTrigger value="variables">Variables Aléatoires</TabsTrigger>
            <TabsTrigger value="lois">Lois Usuelles</TabsTrigger>
          </TabsList>

          {/* COMBINATOIRE */}
          <TabsContent value="combinatoire" className="space-y-4">
            <Card className="border-2 border-amber-200">
              <CardHeader className="bg-amber-50">
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-amber-600" />
                  Analyse Combinatoire
                </CardTitle>
                <CardDescription>Comment compter les objets selon les dispositions</CardDescription>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                {/* Tableau récapitulatif */}
                <div className="bg-slate-50 rounded-lg p-4 border">
                  <h3 className="font-semibold text-slate-800 mb-3">📊 Tableau Récapitulatif</h3>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b-2 border-slate-300">
                        <th className="text-left py-2 px-2">Type</th>
                        <th className="text-center py-2 px-2">Ordre</th>
                        <th className="text-center py-2 px-2">Répétition</th>
                        <th className="text-center py-2 px-2">Formule</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Arrangements avec répétition</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2 font-mono">n<Sup>p</Sup></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Arrangements sans répétition</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2 font-mono">n! / (n−p)!</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Permutations sans répétition</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2 font-mono">n!</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Permutations avec répétition</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2 font-mono">n! / k!</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Combinaisons sans remise</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2 font-mono">n! / (p!(n−p)!)</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2 font-medium">Combinaisons avec remise</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2 font-mono">(n+p−1)! / (p!(n−1)!)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Formules détaillées */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Arrangements A<Sub>n</Sub><Sup>p</Sup></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <Formula title="Avec répétition">
                        <Arrangement n="n" p="p" /> = n<Sup>p</Sup>
                      </Formula>
                      <Formula title="Sans répétition">
                        <Arrangement n="n" p="p" /> = <Frac num="n!" den="(n−p)!" />
                      </Formula>
                      <p className="text-sm text-slate-600 mt-2">
                        <strong>Condition :</strong> 1 {Leq()} p {Leq()} n
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Permutations P<Sub>n</Sub></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <Formula title="Sans répétition">
                        <Permutation n="n" /> = n!
                      </Formula>
                      <Formula title="Avec répétition (k objets identiques)">
                        <Permutation n="n" /> = <Frac num="n!" den="k!" />
                      </Formula>
                      <p className="text-sm text-slate-600 mt-2">
                        <strong>Rappel :</strong> 0! = 1
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Combinaisons C<Sub>n</Sub><Sup>p</Sup></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <Formula title="Sans remise">
                        <Combination n="n" p="p" /> = <Frac num="n!" den="p!(n−p)!" />
                      </Formula>
                      <Formula title="Avec remise (K)">
                        K<Sub>n</Sub><Sup>p</Sup> = <Frac num="(n+p−1)!" den="p!(n−1)!" />
                      </Formula>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Propriétés des Combinaisons</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <ul className="space-y-2 text-sm">
                        <li>• <Combination n="n" p="0" /> = <Combination n="n" p="n" /> = 1</li>
                        <li>• <Combination n="n" p="1" /> = n</li>
                        <li>• <Combination n="n" p="k" /> = <Combination n="n" p="n−k" /> <span className="text-slate-500">(symétrie)</span></li>
                        <li>• <Combination n="n−1" p="p−1" /> + <Combination n="n−1" p="p" /> = <Combination n="n" p="p" /> <span className="text-slate-500">(Pascal)</span></li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Binôme de Newton */}
                <Card className="border-blue-200">
                  <CardHeader className="bg-blue-50 pb-2">
                    <CardTitle className="text-base">Binôme de Newton</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <Formula>
                      (a + b)<Sup>n</Sup> = <Sum from="k=0" to="n" /><Combination n="n" p="k" /> a<Sup>k</Sup> b<Sup>n−k</Sup>
                    </Formula>
                    <p className="text-sm text-slate-600 mt-2">
                      <strong>Exemple :</strong> (a + b)³ = a³ + 3a²b + 3ab² + b³
                    </p>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ENSEMBLES */}
          <TabsContent value="ensembles" className="space-y-4">
            <Card className="border-2 border-emerald-200">
              <CardHeader className="bg-emerald-50">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-emerald-600" />
                  Théorie des Ensembles
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-emerald-200">
                    <CardHeader className="bg-emerald-50 pb-2">
                      <CardTitle className="text-base">Cardinaux</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2">
                          <Badge variant="outline">1</Badge>
                          <span>card(<Overline>A</Overline>) = card(<Omega />) − card(<Math>A</Math>)</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Badge variant="outline">2</Badge>
                          <span>card(<Math>A</Math> <Union /> <Math>B</Math>) = card(<Math>A</Math>) + card(<Math>B</Math>) − card(<Math>A</Math> <Inter /> <Math>B</Math>)</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Badge variant="outline">3</Badge>
                          <span>card(<Math>A</Math> <Inter /> <Overline>B</Overline>) = card(<Math>A</Math>) − card(<Math>A</Math> <Inter /> <Math>B</Math>)</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Badge variant="outline">4</Badge>
                          <span>card(<EmptySet />) = 0</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-emerald-200">
                    <CardHeader className="bg-emerald-50 pb-2">
                      <CardTitle className="text-base">Produit Cartésien</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <Formula title="Cardinal du produit">
                        card(<Math>A</Math> × <Math>B</Math>) = card(<Math>A</Math>) × card(<Math>B</Math>)
                      </Formula>
                      <Formula title="Généralisé">
                        card(A₁ × A₂ × ... × Aₙ) = ∏<Sub>i=1</Sub><Sup>n</Sup> card(Aᵢ)
                      </Formula>
                      <Formula title="Ensemble des parties">
                        card(P(E)) = 2<Sup>n</Sup> où n = card(E)
                      </Formula>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PROBABILITÉS */}
          <TabsContent value="proba" className="space-y-4">
            <Card className="border-2 border-blue-200">
              <CardHeader className="bg-blue-50">
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  Fondements des Probabilités
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-blue-200">
                    <CardHeader className="bg-blue-50 pb-2">
                      <CardTitle className="text-base">Définitions</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <ul className="space-y-2 text-sm">
                        <li><strong>Épreuve aléatoire :</strong> expérience à plusieurs issues</li>
                        <li><strong>Univers Ω :</strong> ensemble des résultats possibles</li>
                        <li><strong>Événement :</strong> partie de Ω</li>
                        <li><strong>Tribu A :</strong> famille de parties stable par complément et réunion</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200">
                    <CardHeader className="bg-blue-50 pb-2">
                      <CardTitle className="text-base">Axiomes de Probabilité</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <ul className="space-y-2">
                        <li>• <Prob event="Ω" /> = 1</li>
                        <li>• <Prob event="A" /> ∈ [0, 1]</li>
                        <li>• Si Aᵢ disjoints : <Prob event="∪Aᵢ" /> = Σ<Prob event="Aᵢ" /></li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-blue-200">
                  <CardHeader className="bg-blue-50 pb-2">
                    <CardTitle className="text-base">Propriétés Fondamentales</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <div className="grid md:grid-cols-2 gap-4">
                      <ul className="space-y-2">
                        <li>• <Prob event="∅" /> = 0</li>
                        <li>• <Prob event={<span><Overline>A</Overline></span>} /> = 1 − <Prob event="A" /></li>
                        <li>• Si A ⊂ B alors <Prob event="B" /> {Geq()} <Prob event="A" /></li>
                      </ul>
                      <Formula title="Formule d'addition">
                        <Prob event={<span>A <Union /> B</span>} /> = <Prob event="A" /> + <Prob event="B" /> − <Prob event={<span>A <Inter /> B</span>} />
                      </Formula>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-purple-200">
                  <CardHeader className="bg-purple-50 pb-2">
                    <CardTitle className="text-base">Cas d'Équiprobabilité</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <Formula title="Si tous les résultats sont équiprobables">
                      <Prob event="A" /> = <Frac num="|A|" den="|Ω|" /> = <Frac num="cas favorables" den="cas possibles" />
                    </Formula>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CONDITIONNEMENT */}
          <TabsContent value="conditionnel" className="space-y-4">
            <Card className="border-2 border-purple-200">
              <CardHeader className="bg-purple-50">
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-purple-600" />
                  Probabilités Conditionnelles et Indépendance
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-purple-200">
                    <CardHeader className="bg-purple-50 pb-2">
                      <CardTitle className="text-base">Probabilité Conditionnelle</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <Formula title="Définition (P(B) > 0)">
                        <ProbCond a="A" b="B" /> = <Frac num={<Prob event={<span>A <Inter /> B</span>} />} den={<Prob event="B" />} />
                      </Formula>
                      <p className="text-sm text-slate-600 mt-2">
                        "Probabilité de A sachant que B s'est réalisé"
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-purple-200">
                    <CardHeader className="bg-purple-50 pb-2">
                      <CardTitle className="text-base">Formule de Multiplication</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <Formula>
                        <Prob event={<span>A <Inter /> B</span>} /> = <Prob event="A" /> × <ProbCond b="B" a="A" />
                      </Formula>
                      <p className="text-sm text-slate-600 mt-2">
                        <Prob event="A" /> × <ProbCond b="B" a="A" /> = <Prob event="B" /> × <ProbCond a="A" b="B" />
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-purple-200">
                  <CardHeader className="bg-purple-50 pb-2">
                    <CardTitle className="text-base">Théorème des Probabilités Totales</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <p className="text-sm text-slate-600 mb-2">
                      Si (Bₙ) est une partition de Ω :
                    </p>
                    <Formula>
                      <Prob event="A" /> = <Sum from="n" /><ProbCond a="A" b="Bₙ" /> × <Prob event="Bₙ" />
                    </Formula>
                  </CardContent>
                </Card>

                <Card className="border-purple-200">
                  <CardHeader className="bg-purple-50 pb-2">
                    <CardTitle className="text-base">Théorème de Bayes</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <Formula>
                      <ProbCond a="Bₖ" b="A" /> = <Frac num={<span><ProbCond a="A" b="Bₖ" /> × <Prob event="Bₖ" /></span>} den={<span><Sum from="n" /><ProbCond a="A" b="Bₙ" /> × <Prob event="Bₙ" /></span>} />
                    </Formula>
                    <p className="text-sm text-slate-600 mt-2">
                      "Retourne" les probabilités conditionnelles
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-amber-200">
                  <CardHeader className="bg-amber-50 pb-2">
                    <CardTitle className="text-base">Indépendance</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <Formula title="A et B indépendants">
                      <Prob event={<span>A <Inter /> B</span>} /> = <Prob event="A" /> × <Prob event="B" />
                    </Formula>
                    <p className="text-sm text-slate-600 mt-2">
                      Équivaut à : <ProbCond a="A" b="B" /> = <Prob event="A" />
                    </p>
                    <div className="bg-amber-50 rounded-lg p-3 mt-3 border border-amber-200">
                      <p className="text-amber-800 text-sm">
                        <strong>Attention :</strong> Indépendance mutuelle ≠ Indépendance 2 à 2
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* VARIABLES ALÉATOIRES */}
          <TabsContent value="variables" className="space-y-4">
            <Card className="border-2 border-rose-200">
              <CardHeader className="bg-rose-50">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-rose-600" />
                  Variables Aléatoires
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-rose-200">
                    <CardHeader className="bg-rose-50 pb-2">
                      <CardTitle className="text-base">Variable Discrète</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Prend des valeurs isolées (ex: {`{0, 1, 2, ...}`})
                      </p>
                      <Formula title="Espérance">
                        <Expected x="X" /> = Σ pᵢ × xᵢ
                      </Formula>
                      <Formula title="Variance">
                        <Variance x="X" /> = Σ pᵢ(xᵢ − <Expected x="X" />)² = <Expected x="X²" /> − <Expected x="X" />²
                      </Formula>
                    </CardContent>
                  </Card>

                  <Card className="border-rose-200">
                    <CardHeader className="bg-rose-50 pb-2">
                      <CardTitle className="text-base">Variable Continue</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Prend toutes les valeurs dans un intervalle
                      </p>
                      <Formula title="Densité f(x)">
                        f(x) {Geq()} 0 et ∫f(x)dx = 1
                      </Formula>
                      <Formula title="Espérance">
                        <Expected x="X" /> = ∫ x⋅f(x)dx
                      </Formula>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-rose-200">
                  <CardHeader className="bg-rose-50 pb-2">
                    <CardTitle className="text-base">Fonction de Répartition F(x)</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <Formula>
                      F(x) = <Prob event={<span>X {Leq()} x</span>} />
                    </Formula>
                    <div className="grid md:grid-cols-3 gap-2 mt-3 text-sm">
                      <div className="bg-slate-50 rounded p-2 text-center">
                        F est croissante
                      </div>
                      <div className="bg-slate-50 rounded p-2 text-center">
                        F(−∞) = 0, F(+∞) = 1
                      </div>
                      <div className="bg-slate-50 rounded p-2 text-center">
                        <Prob event={<span>a {"<"} X {Leq()} b</span>} /> = F(b) − F(a)
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-rose-200">
                  <CardHeader className="bg-rose-50 pb-2">
                    <CardTitle className="text-base">Propriétés de l'Espérance et Variance</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-slate-700 mb-2">Espérance</h4>
                        <ul className="space-y-1 text-sm">
                          <li>• <Expected x="aX + b" /> = a<Expected x="X" /> + b</li>
                          <li>• <Expected x="X + Y" /> = <Expected x="X" /> + <Expected x="Y" /></li>
                          <li>• <Expected x="c" /> = c</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-700 mb-2">Variance</h4>
                        <ul className="space-y-1 text-sm">
                          <li>• <Variance x="aX + b" /> = a²<Variance x="X" /></li>
                          <li>• <Variance x="c" /> = 0</li>
                          <li>• <StdDev x="aX" /> = |a|<StdDev x="X" /></li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-blue-200">
                  <CardHeader className="bg-blue-50 pb-2">
                    <CardTitle className="text-base">Covariance et Corrélation</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <Formula title="Covariance">
                      cov(X, Y) = <Expected x={<span>(X − <Expected x="X" />)(Y − <Expected x="Y" />)</span>} /> = <Expected x="XY" /> − <Expected x="X" /><Expected x="Y" />
                    </Formula>
                    <Formula title="Coefficient de corrélation">
                      R(X, Y) = <Frac num="cov(X, Y)" den={<span><StdDev x="X" /><StdDev x="Y" /></span>} />
                    </Formula>
                    <p className="text-sm text-slate-600 mt-2">
                      −1 {Leq()} R(X, Y) {Leq()} 1 | Si X, Y indépendants → cov(X, Y) = 0 (réciproque fausse)
                    </p>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* LOIS USUELLES */}
          <TabsContent value="lois" className="space-y-4">
            <Card className="border-2 border-cyan-200">
              <CardHeader className="bg-cyan-50">
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-cyan-600" />
                  Lois Usuelles
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                {/* Lois Discrètes */}
                <h3 className="font-semibold text-lg text-slate-800">📊 Lois Discrètes</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Bernoulli <Bernoulli p="p" /></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        X ∈ {`{0, 1}`} : P(X=1) = p, P(X=0) = q = 1−p
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold">p</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold">pq</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">σ(X)</div>
                          <div className="font-semibold">√pq</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Binomiale <Binomial n="n" p="p" /></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Nombre de succès parmi n épreuves de Bernoulli
                      </p>
                      <Formula>
                        P(X=k) = <Combination n="n" p="k" /> p<Sup>k</Sup> q<Sup>n−k</Sup>
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold">np</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold">npq</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">σ(X)</div>
                          <div className="font-semibold">√npq</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Géométrique <Geometric p="p" /></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Nombre d'essais pour le 1er succès
                      </p>
                      <Formula>
                        P(X=n) = q<Sup>n−1</Sup> × p
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold">1/p</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold">q/p²</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">σ(X)</div>
                          <div className="font-semibold">√q/p</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Poisson <PoissonDist lambda="λ" /></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Files d'attente, événements rares
                      </p>
                      <Formula>
                        P(X=k) = e<Sup>−λ</Sup> × λ<Sup>k</Sup> / k!
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold"><Lambda /></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold"><Lambda /></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">σ(X)</div>
                          <div className="font-semibold">√λ</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Lois Continues */}
                <h3 className="font-semibold text-lg text-slate-800 mt-6">📈 Lois Continues</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Exponentielle <Exponential alpha="α" /></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Temps d'attente, durée de vie
                      </p>
                      <Formula>
                        f(x) = <Alpha />e<Sup>−αx</Sup> (x ≥ 0)
                      </Formula>
                      <div className="grid grid-cols-2 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold">1/α</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold">1/α²</div>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 mt-2">
                        P(X &gt; t) = e<Sup>−αt</Sup>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Normale <NormalDist m="m" sigma="σ" /></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Loi la plus importante (courbe en cloche)
                      </p>
                      <Formula>
                        f(x) = <Frac num="1" den={<span><Sigma />√2<Pi /></span>} /> e<Sup>−(x−m)²/2σ²</Sup>
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold">m</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold">σ²</div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">σ(X)</div>
                          <div className="font-semibold">σ</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200 md:col-span-2">
                    <CardHeader className="bg-blue-50 pb-2">
                      <CardTitle className="text-base">Normale Centrée Réduite N(0, 1)</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Formula title="Standardisation">
                            T = <Frac num={<span>X − m</span>} den={<Sigma />} /> ~ N(0, 1)
                          </Formula>
                        </div>
                        <div>
                          <ul className="space-y-1 text-sm">
                            <li>• P(T {Leq()} −a) = 1 − P(T {Leq()} a)</li>
                            <li>• P(−a {Leq()} T {Leq()} a) = 2P(T {Leq()} a) − 1</li>
                          </ul>
                        </div>
                      </div>
                      <div className="bg-amber-50 rounded-lg p-3 mt-3 border border-amber-200">
                        <p className="text-amber-800 text-sm">
                          <strong>Règle empirique :</strong> 68% des valeurs dans [m−σ, m+σ], 95% dans [m−2σ, m+2σ], 99.7% dans [m−3σ, m+3σ]
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Tableau récapitulatif des lois */}
                <Card className="border-slate-200">
                  <CardHeader className="bg-slate-100 pb-2">
                    <CardTitle className="text-base">📋 Tableau Récapitulatif des Lois</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b-2 border-slate-300">
                            <th className="text-left py-2 px-2">Loi</th>
                            <th className="text-center py-2 px-2">E(X)</th>
                            <th className="text-center py-2 px-2">V(X)</th>
                            <th className="text-center py-2 px-2">σ(X)</th>
                            <th className="text-left py-2 px-2">Application</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Bernoulli B(p)</td>
                            <td className="text-center py-2 px-2">p</td>
                            <td className="text-center py-2 px-2">pq</td>
                            <td className="text-center py-2 px-2">√pq</td>
                            <td className="py-2 px-2">Épreuve unique (succès/échec)</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Binomiale B(n,p)</td>
                            <td className="text-center py-2 px-2">np</td>
                            <td className="text-center py-2 px-2">npq</td>
                            <td className="text-center py-2 px-2">√npq</td>
                            <td className="py-2 px-2">Nombre de succès sur n essais</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Géométrique G(p)</td>
                            <td className="text-center py-2 px-2">1/p</td>
                            <td className="text-center py-2 px-2">q/p²</td>
                            <td className="text-center py-2 px-2">√q/p</td>
                            <td className="py-2 px-2">Temps d'attente du 1er succès</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Poisson P(λ)</td>
                            <td className="text-center py-2 px-2">λ</td>
                            <td className="text-center py-2 px-2">λ</td>
                            <td className="text-center py-2 px-2">√λ</td>
                            <td className="py-2 px-2">Files d'attente, événements rares</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Exponentielle E(α)</td>
                            <td className="text-center py-2 px-2">1/α</td>
                            <td className="text-center py-2 px-2">1/α²</td>
                            <td className="text-center py-2 px-2">1/α</td>
                            <td className="py-2 px-2">Durée de vie, temps d'attente</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-2 font-medium">Normale N(m, σ)</td>
                            <td className="text-center py-2 px-2">m</td>
                            <td className="text-center py-2 px-2">σ²</td>
                            <td className="text-center py-2 px-2">σ</td>
                            <td className="py-2 px-2">Phénomènes naturels, erreurs</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Print Button */}
        <div className="mt-6 text-center">
          <Button 
            onClick={() => window.print()}
            className="bg-slate-700 hover:bg-slate-800"
          >
            🖨️ Imprimer cette fiche
          </Button>
        </div>
      </main>
    </div>
  )
}

// Helper component for Overline
function Overline({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="absolute top-0 left-0 right-0 h-0.5 bg-slate-800 -mt-0.5"></span>
      {children}
    </span>
  )
}
