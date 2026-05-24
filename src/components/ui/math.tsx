'use client'

import { cn } from '@/lib/utils'

interface MathProps {
  children: React.ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  block?: boolean
}

// Inline math component
export function Math({ children, className, size = 'md', block = false }: MathProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  }
  
  return (
    <span
      className={cn(
        'font-serif italic',
        sizeClasses[size],
        block && 'block text-center my-2',
        className
      )}
    >
      {children}
    </span>
  )
}

// Block equation with box
export function Equation({ children, className, title }: { children: React.ReactNode; className?: string; title?: string }) {
  return (
    <div className={cn('my-4', className)}>
      {title && (
        <div className="text-sm font-medium text-slate-600 mb-2">{title}</div>
      )}
      <div className="bg-slate-50 border-2 border-slate-200 rounded-lg p-4 text-center">
        <div className="text-lg font-serif">
          {children}
        </div>
      </div>
    </div>
  )
}

// Important formula with highlight
export function Formula({ children, title, className }: { children: React.ReactNode; title?: string; className?: string }) {
  return (
    <div className={cn('my-4', className)}>
      {title && (
        <div className="text-sm font-semibold text-amber-700 mb-2 flex items-center gap-2">
          <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
          {title}
        </div>
      )}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-xl p-4 text-center shadow-sm">
        <div className="text-xl font-serif font-medium text-slate-800">
          {children}
        </div>
      </div>
    </div>
  )
}

// Subscript
export function Sub({ children }: { children: React.ReactNode }) {
  return <sub className="text-[0.7em] -mt-1">{children}</sub>
}

// Superscript
export function Sup({ children }: { children: React.ReactNode }) {
  return <sup className="text-[0.7em] -mt-1">{children}</sup>
}

// Fraction
export function Frac({ num, den }: { num: React.ReactNode; den: React.ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center align-middle mx-1">
      <span className="border-b border-slate-800 pb-0.5 px-1">{num}</span>
      <span className="pt-0.5 px-1">{den}</span>
    </span>
  )
}

// Square root
export function Sqrt({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="text-xl">√</span>
      <span className="border-t-2 border-slate-800 px-1">{children}</span>
    </span>
  )
}

// Sum
export function Sum({ from, to, children }: { from?: React.ReactNode; to?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center mx-1">
      {to && <span className="text-xs">{to}</span>}
      <span className="text-2xl">Σ</span>
      {from && <span className="text-xs">{from}</span>}
      {children}
    </span>
  )
}

// Integral
export function Integral({ from, to }: { from?: React.ReactNode; to?: React.ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center mx-1">
      {to && <span className="text-xs">{to}</span>}
      <span className="text-2xl font-serif">∫</span>
      {from && <span className="text-xs">{from}</span>}
    </span>
  )
}

// Combination C(n,p)
export function Combination({ n, p }: { n: React.ReactNode; p: React.ReactNode }) {
  return (
    <span className="inline-flex items-center mx-1">
      <span className="text-lg font-serif">C</span>
      <span className="flex flex-col text-[0.65em] ml-0.5">
        <span>{n}</span>
        <span>{p}</span>
      </span>
    </span>
  )
}

// Arrangement A(n,p)
export function Arrangement({ n, p }: { n: React.ReactNode; p: React.ReactNode }) {
  return (
    <span className="inline-flex items-center mx-1">
      <span className="text-lg font-serif">A</span>
      <span className="flex flex-col text-[0.65em] ml-0.5">
        <span>{n}</span>
        <span>{p}</span>
      </span>
    </span>
  )
}

// Permutation P(n)
export function Permutation({ n }: { n: React.ReactNode }) {
  return (
    <span className="inline-flex items-center mx-1">
      <span className="text-lg font-serif">P</span>
      <sub className="text-[0.7em]">{n}</sub>
    </span>
  )
}

// Probability P(A)
export function Prob({ event }: { event: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif">P</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{event}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Probability conditionnelle P(A|B)
export function ProbCond({ a, b }: { a: React.ReactNode; b: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif">P</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{a}</span>
      <span className="text-[0.85em]">|</span>
      <span className="italic">{b}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Set notation
export function Set({ elements }: { elements: string }) {
  return <span className="font-mono">{'{'}{elements}{'}'}</span>
}

// Union
export function Union() {
  return <span className="text-lg mx-1">∪</span>
}

// Intersection
export function Inter() {
  return <span className="text-lg mx-1">∩</span>
}

// Complement
export function Complement({ a }: { a: React.ReactNode }) {
  return <span><span className="text-lg">̄</span><span className="italic">{a}</span></span>
}

// Element of
export function ElementOf() {
  return <span className="text-lg mx-1">∈</span>
}

// Not element of
export function NotElementOf() {
  return <span className="text-lg mx-1">∉</span>
}

// Subset
export function Subset() {
  return <span className="text-lg mx-1">⊂</span>
}

// Empty set
export function EmptySet() {
  return <span className="text-lg">∅</span>
}

// Omega (universe)
export function Omega() {
  return <span className="text-lg italic">Ω</span>
}

// Less than or equal
export function Leq() {
  return <span className="mx-0.5">≤</span>
}

// Greater than or equal
export function Geq() {
  return <span className="mx-0.5">≥</span>
}

// Not equal
export function Neq() {
  return <span className="mx-0.5">≠</span>
}

// Approx
export function Approx() {
  return <span className="mx-0.5">≈</span>
}

// Times
export function Times() {
  return <span className="mx-0.5">×</span>
}

// Divided by
export function Div() {
  return <span className="mx-0.5">÷</span>
}

// Plus minus
export function PlusMinus() {
  return <span className="mx-0.5">±</span>
}

// Infinity
export function Infinity() {
  return <span className="text-lg">∞</span>
}

// Partial derivative
export function Partial() {
  return <span className="text-lg italic">∂</span>
}

// Alpha, Beta, Lambda, Sigma
export function Alpha() { return <span className="italic">α</span> }
export function Beta() { return <span className="italic">β</span> }
export function Lambda() { return <span className="italic">λ</span> }
export function Sigma() { return <span className="italic">σ</span> }
export function Pi() { return <span className="italic">π</span> }
export function Mu() { return <span className="italic">μ</span> }

// Overline
export function Overline({ children }: { children: React.ReactNode }) {
  return <span className="inline-block relative">
    <span className="absolute top-0 left-0 right-0 border-t border-slate-800"></span>
    {children}
  </span>
}

// Vector
export function Vector({ children }: { children: React.ReactNode }) {
  return <span className="inline-block relative">
    <span className="absolute -top-1 left-0 right-0 text-center">→</span>
    {children}
  </span>
}

// Expected value E(X)
export function Expected({ x }: { x: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif">E</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{x}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Variance V(X)
export function Variance({ x }: { x: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif">V</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{x}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Standard deviation σ(X)
export function StdDev({ x }: { x: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <Sigma />
      <span className="text-[0.85em]">(</span>
      <span className="italic">{x}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Normal distribution N(m, σ)
export function NormalDist({ m, sigma }: { m: React.ReactNode; sigma: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif">N</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{m}</span>
      <span>, </span>
      <span className="italic">{sigma}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Binomial B(n, p)
export function Binomial({ n, p }: { n: React.ReactNode; p: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif">B</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{n}</span>
      <span>, </span>
      <span className="italic">{p}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Poisson P(λ)
export function PoissonDist({ lambda }: { lambda: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif italic">P</span>
      <span className="text-[0.85em]">(</span>
      <Lambda />
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Geometric G(p)
export function Geometric({ p }: { p: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif italic">G</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{p}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Exponential E(α)
export function Exponential({ alpha }: { alpha: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif italic">E</span>
      <span className="text-[0.85em]">(</span>
      <Alpha />
      <span className="text-[0.85em]">)</span>
    </span>
  )
}

// Bernoulli B(p)
export function Bernoulli({ p }: { p: React.ReactNode }) {
  return (
    <span className="inline-flex items-center">
      <span className="font-serif italic">B</span>
      <span className="text-[0.85em]">(</span>
      <span className="italic">{p}</span>
      <span className="text-[0.85em]">)</span>
    </span>
  )
}
