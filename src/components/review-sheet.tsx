'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, BookOpen, Calculator, FileText, Lightbulb } from 'lucide-react'
import { Latex, Equation, Formula, DefinitionBox, PropertyBox, M, D } from '@/components/ui/latex'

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
                <div className="bg-slate-50 rounded-lg p-4 border overflow-x-auto">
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
                        <td className="text-center py-2 px-2"><M>{`n^p`}</M></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Arrangements sans répétition</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2"><M>{`\\frac{n!}{(n-p)!}`}</M></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Permutations sans répétition</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2"><M>{`n!`}</M></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Permutations avec répétition</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2"><M>{`\\frac{n!}{k!}`}</M></td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2 px-2 font-medium">Combinaisons sans remise</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2"><M>{`\\binom{n}{p} = \\frac{n!}{p!(n-p)!}`}</M></td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2 font-medium">Combinaisons avec remise</td>
                        <td className="text-center py-2 px-2">✗</td>
                        <td className="text-center py-2 px-2">✓</td>
                        <td className="text-center py-2 px-2"><M>{`K_n^p = \\binom{n+p-1}{p}`}</M></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Formules détaillées */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Arrangements</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3 space-y-3">
                      <Formula title="Avec répétition">
                        {`A_n^p = n^p`}
                      </Formula>
                      <Formula title="Sans répétition">
                        {`A_n^p = \\frac{n!}{(n-p)!}`}
                      </Formula>
                      <p className="text-sm text-slate-600">
                        <strong>Condition :</strong> <M>{`1 \\leq p \\leq n`}</M>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Permutations</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3 space-y-3">
                      <Formula title="Sans répétition">
                        {`P_n = n!`}
                      </Formula>
                      <Formula title="Avec répétition">
                        {`P_n^{(n_1, n_2, \\ldots)} = \\frac{n!}{n_1! \\times n_2! \\times \\ldots}`}
                      </Formula>
                      <p className="text-sm text-slate-600">
                        <strong>Rappel :</strong> <M>{`0! = 1`}</M>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Combinaisons</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3 space-y-3">
                      <Formula title="Sans remise">
                        {`\\binom{n}{p} = \\frac{n!}{p!(n-p)!}`}
                      </Formula>
                      <Formula title="Avec remise">
                        {`K_n^p = \\binom{n+p-1}{p}`}
                      </Formula>
                    </CardContent>
                  </Card>

                  <Card className="border-amber-200">
                    <CardHeader className="bg-amber-50 pb-2">
                      <CardTitle className="text-base">Propriétés des Combinaisons</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <ul className="space-y-2 text-sm">
                        <li>• <M>{`\\binom{n}{0} = \\binom{n}{n} = 1`}</M></li>
                        <li>• <M>{`\\binom{n}{1} = n`}</M></li>
                        <li>• <M>{`\\binom{n}{k} = \\binom{n}{n-k}`}</M> <span className="text-slate-500">(symétrie)</span></li>
                        <li>• <M>{`\\binom{n-1}{p-1} + \\binom{n-1}{p} = \\binom{n}{p}`}</M> <span className="text-slate-500">(Pascal)</span></li>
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
                      {`(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k`}
                    </Formula>
                    <p className="text-sm text-slate-600 mt-2">
                      <strong>Exemple :</strong> <M>{`(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3`}</M>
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
                    <CardContent className="pt-3 space-y-3">
                      <PropertyBox title="Complémentaire" formula="|\\bar{A}| = |\\Omega| - |A|" />
                      <PropertyBox title="Union" formula="|A \\cup B| = |A| + |B| - |A \\cap B|" />
                      <PropertyBox title="Différence" formula="|A \\cap \\bar{B}| = |A| - |A \\cap B|" />
                    </CardContent>
                  </Card>

                  <Card className="border-emerald-200">
                    <CardHeader className="bg-emerald-50 pb-2">
                      <CardTitle className="text-base">Produit Cartésien</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3 space-y-3">
                      <Formula title="Cardinal du produit">
                        {`|A \\times B| = |A| \\times |B|`}
                      </Formula>
                      <Formula title="Généralisé">
                        {`|A_1 \\times A_2 \\times \\ldots \\times A_n| = \\prod_{i=1}^{n} |A_i|`}
                      </Formula>
                      <Formula title="Ensemble des parties">
                        {`|P(E)| = 2^n`}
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
                        <li>• <M>{`P(\\Omega) = 1`}</M></li>
                        <li>• <M>{`P(A) \\in [0, 1]`}</M></li>
                        <li>• Si <M>{`A_i`}</M> disjoints : <M>{`P(\\cup A_i) = \\sum P(A_i)`}</M></li>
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
                        <li>• <M>{`P(\\emptyset) = 0`}</M></li>
                        <li>• <M>{`P(\\bar{A}) = 1 - P(A)`}</M></li>
                        <li>• Si <M>{`A \\subset B`}</M> alors <M>{`P(B) \\geq P(A)`}</M></li>
                      </ul>
                      <Formula title="Formule d'addition (Poincaré)">
                        {`P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`}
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
                      {`P(A) = \\frac{|A|}{|\\Omega|}`}
                    </Formula>
                    <p className="text-sm text-slate-600 mt-1">où n = |E|, P(A) = (cas favorables) / (cas possibles)</p>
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
                        {`P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}`}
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
                        {`P(A \\cap B) = P(A) \\times P(B \\mid A)`}
                      </Formula>
                      <p className="text-sm text-slate-600 mt-2">
                        <M>{`P(A) \\times P(B \\mid A) = P(B) \\times P(A \\mid B)`}</M>
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <PropertyBox title="Théorème des Probabilités Totales" formula="P(A) = \\sum_{n} P(A \\mid B_n) \\times P(B_n)" />

                <Formula title="Théorème de Bayes">
                  {`P(B_k \\mid A) = \\frac{P(A \\mid B_k) \\times P(B_k)}{\\sum_{n} P(A \\mid B_n) \\times P(B_n)}`}
                </Formula>

                <Card className="border-amber-200">
                  <CardHeader className="bg-amber-50 pb-2">
                    <CardTitle className="text-base">Indépendance</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <Formula title="A et B indépendants">
                      {`P(A \\cap B) = P(A) \\times P(B)`}
                    </Formula>
                    <p className="text-sm text-slate-600 mt-2">
                      Équivaut à : <M>{`P(A \\mid B) = P(A)`}</M>
                    </p>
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
                        Prend des valeurs isolées (ex: <M>{`\\{0, 1, 2, \\ldots\\}`}</M>)
                      </p>
                      <Formula title="Espérance">
                        {`E(X) = \\sum p_i \\times x_i`}
                      </Formula>
                      <Formula title="Variance">
                        {`V(X) = \\sum p_i(x_i - E(X))^2 = E(X^2) - E(X)^2`}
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
                        {`f(x) \\geq 0`}
                      </Formula>
                      <p className="text-sm text-slate-600 mt-1">et <M>{`\\int_{-\\infty}^{+\\infty} f(x)\\,dx = 1`}</M></p>
                      <Formula title="Espérance">
                        {`E(X) = \\int_{-\\infty}^{+\\infty} x \\cdot f(x)\\,dx`}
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
                      {`F(x) = P(X \\leq x)`}
                    </Formula>
                    <div className="grid md:grid-cols-3 gap-2 mt-3 text-sm">
                      <div className="bg-slate-50 rounded p-2 text-center">
                        F est croissante
                      </div>
                      <div className="bg-slate-50 rounded p-2 text-center">
                        <M>{`F(-\\infty) = 0,\\ F(+\\infty) = 1`}</M>
                      </div>
                      <div className="bg-slate-50 rounded p-2 text-center">
                        <M>{`P(a < X \\leq b) = F(b) - F(a)`}</M>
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
                          <li>• <M>{`E(aX + b) = aE(X) + b`}</M></li>
                          <li>• <M>{`E(X + Y) = E(X) + E(Y)`}</M></li>
                          <li>• <M>{`E(c) = c`}</M></li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-700 mb-2">Variance</h4>
                        <ul className="space-y-1 text-sm">
                          <li>• <M>{`V(aX + b) = a^2 V(X)`}</M></li>
                          <li>• <M>{`V(c) = 0`}</M></li>
                          <li>• <M>{`\\sigma(aX) = |a|\\sigma(X)`}</M></li>
                        </ul>
                      </div>
                    </div>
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
                      <CardTitle className="text-base">Bernoulli <M>{`B(p)`}</M></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        <M>{`X \\in \\{0, 1\\}`}</M> : <M>{`P(X=1) = p,\\ P(X=0) = q = 1-p`}</M>
                      </p>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold"><M>{`p`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold"><M>{`pq`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500"><M>{`\\sigma(X)`}</M></div>
                          <div className="font-semibold"><M>{`\\sqrt{pq}`}</M></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Binomiale <M>{`B(n, p)`}</M></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Nombre de succès parmi n épreuves de Bernoulli
                      </p>
                      <Formula>
                        {`P(X=k) = \\binom{n}{k} p^k q^{n-k}`}
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold"><M>{`np`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold"><M>{`npq`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500"><M>{`\\sigma(X)`}</M></div>
                          <div className="font-semibold"><M>{`\\sqrt{npq}`}</M></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Géométrique <M>{`G(p)`}</M></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Nombre d'essais pour le 1er succès
                      </p>
                      <Formula>
                        {`P(X=n) = q^{n-1} \\times p`}
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold"><M>{`\\frac{1}{p}`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold"><M>{`\\frac{q}{p^2}`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500"><M>{`\\sigma(X)`}</M></div>
                          <div className="font-semibold"><M>{`\\frac{\\sqrt{q}}{p}`}</M></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Poisson <M>{`P(\\lambda)`}</M></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Files d'attente, événements rares
                      </p>
                      <Formula>
                        {`P(X=k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}`}
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold"><M>{`\\lambda`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold"><M>{`\\lambda`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500"><M>{`\\sigma(X)`}</M></div>
                          <div className="font-semibold"><M>{`\\sqrt{\\lambda}`}</M></div>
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
                      <CardTitle className="text-base">Exponentielle <M>{`E(\\alpha)`}</M></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Temps d'attente, durée de vie
                      </p>
                      <Formula>
                        {`f(x) = \\alpha e^{-\\alpha x} \\quad (x \\geq 0)`}
                      </Formula>
                      <div className="grid grid-cols-2 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold"><M>{`\\frac{1}{\\alpha}`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold"><M>{`\\frac{1}{\\alpha^2}`}</M></div>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 mt-2">
                        <M>{`P(X > t) = e^{-\\alpha t}`}</M>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-cyan-200">
                    <CardHeader className="bg-cyan-50 pb-2">
                      <CardTitle className="text-base">Normale <M>{`N(m, \\sigma)`}</M></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <p className="text-sm text-slate-600 mb-2">
                        Loi la plus importante (courbe en cloche)
                      </p>
                      <Formula>
                        {`f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-m)^2}{2\\sigma^2}}`}
                      </Formula>
                      <div className="grid grid-cols-3 gap-2 text-center mt-2">
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">E(X)</div>
                          <div className="font-semibold"><M>{`m`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500">V(X)</div>
                          <div className="font-semibold"><M>{`\\sigma^2`}</M></div>
                        </div>
                        <div className="bg-slate-50 rounded p-2">
                          <div className="text-xs text-slate-500"><M>{`\\sigma(X)`}</M></div>
                          <div className="font-semibold"><M>{`\\sigma`}</M></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200 md:col-span-2">
                    <CardHeader className="bg-blue-50 pb-2">
                      <CardTitle className="text-base">Normale Centrée Réduite <M>{`N(0, 1)`}</M></CardTitle>
                    </CardHeader>
                    <CardContent className="pt-3">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Formula title="Standardisation">
                            {`T = \\frac{X - m}{\\sigma} \\sim N(0, 1)`}
                          </Formula>
                        </div>
                        <div>
                          <ul className="space-y-1 text-sm">
                            <li>• <M>{`P(T \\leq -a) = 1 - P(T \\leq a)`}</M></li>
                            <li>• <M>{`P(-a \\leq T \\leq a) = 2P(T \\leq a) - 1`}</M></li>
                          </ul>
                        </div>
                      </div>
                      <div className="bg-amber-50 rounded-lg p-3 mt-3 border border-amber-200">
                        <p className="text-amber-800 text-sm">
                          <strong>Règle empirique :</strong> 68% des valeurs dans <M>{`[m-\\sigma, m+\\sigma]`}</M>, 95% dans <M>{`[m-2\\sigma, m+2\\sigma]`}</M>, 99.7% dans <M>{`[m-3\\sigma, m+3\\sigma]`}</M>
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
                            <th className="text-center py-2 px-2"><M>{`\\sigma(X)`}</M></th>
                            <th className="text-left py-2 px-2">Application</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Bernoulli <M>{`B(p)`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`p`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`pq`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\sqrt{pq}`}</M></td>
                            <td className="py-2 px-2">Épreuve simple</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Binomiale <M>{`B(n,p)`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`np`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`npq`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\sqrt{npq}`}</M></td>
                            <td className="py-2 px-2">Nombre de succès</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Géométrique <M>{`G(p)`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`1/p`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`q/p^2`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\sqrt{q}/p`}</M></td>
                            <td className="py-2 px-2">Temps d'attente</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Poisson <M>{`P(\\lambda)`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\lambda`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\lambda`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\sqrt{\\lambda}`}</M></td>
                            <td className="py-2 px-2">Files d'attente</td>
                          </tr>
                          <tr className="border-b">
                            <td className="py-2 px-2 font-medium">Exponentielle <M>{`E(\\alpha)`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`1/\\alpha`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`1/\\alpha^2`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`1/\\alpha`}</M></td>
                            <td className="py-2 px-2">Durée de vie</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-2 font-medium">Normale <M>{`N(m,\\sigma)`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`m`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\sigma^2`}</M></td>
                            <td className="text-center py-2 px-2"><M>{`\\sigma`}</M></td>
                            <td className="py-2 px-2">Phénomènes naturels</td>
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
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-4 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm text-slate-600">
          Cours de Probabilités - ENSA Agadir - Prof. Ghizlane Lakhnati - 2019-2020
        </div>
      </footer>
    </div>
  )
}
