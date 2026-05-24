'use client'

import { useEffect, useRef, useCallback } from 'react'
import katex from 'katex'
import { cn } from '@/lib/utils'

interface LatexProps {
  children: string
  className?: string
  displayMode?: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

// Main LaTeX component for rendering math - using ref for direct DOM manipulation
export function Latex({ children, className, displayMode = false, size = 'md' }: LatexProps) {
  const containerRef = useRef<HTMLSpanElement>(null)

  const renderLatex = useCallback(() => {
    if (!containerRef.current || !children) return

    // Fix for Next.js/TypeScript compilation doubling backslashes
    // Convert \\frac to \frac, \\times to \times, etc.
    // But preserve intentional \\ for newlines (\\ followed by space or end)
    let processedLatex = children
      .replace(/\\\\([a-zA-Z])/g, '\\$1')  // \\frac → \frac
      .replace(/\\\\\{/g, '\\{')           // \\{ → \{
      .replace(/\\\\\}/g, '\\}')           // \\} → \}
      .replace(/\\\\_/g, '\\_')            // \\_ → \_
      .replace(/\\\\\^/g, '\\^')           // \\^ → \^
      .replace(/\\\\\(/g, '\\(')           // \\( → \(
      .replace(/\\\\\)/g, '\\)')           // \\) → \)
      .replace(/\\\\\[/g, '\\[')           // \\[ → \[
      .replace(/\\\\\]/g, '\\]')           // \\] → \]
      .replace(/\\\\,/g, '\\,')            // \\, → \,
      .replace(/\\\\;/g, '\\;')            // \\; → \;
      .replace(/\\\\!/g, '\\!')            // \\! → \!
      .replace(/\\\\ /g, '\\ ')            // \\  → \ 

    try {
      katex.render(processedLatex, containerRef.current, {
        displayMode,
        throwOnError: false,
        trust: true,
        strict: false,
        output: 'html',
        fleqn: false,
      })
    } catch (error) {
      console.error('KaTeX rendering error:', error, 'for input:', processedLatex)
      if (containerRef.current) {
        containerRef.current.textContent = processedLatex
        containerRef.current.style.color = 'red'
      }
    }
  }, [children, displayMode])

  useEffect(() => {
    renderLatex()
  }, [renderLatex])

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  }

  return (
    <span
      ref={containerRef}
      className={cn(
        displayMode 
          ? 'block my-2 text-center overflow-x-auto w-full katex-display' 
          : 'inline-flex items-baseline align-middle',
        sizeClasses[size],
        className
      )}
    />
  )
}

// Block equation with nice styling
export function Equation({ children, className, title }: { children: string; className?: string; title?: string }) {
  return (
    <div className={cn('my-4', className)}>
      {title && (
        <div className="text-sm font-medium text-slate-600 mb-2">{title}</div>
      )}
      <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-4 text-center overflow-x-auto">
        <Latex displayMode size="lg">{children}</Latex>
      </div>
    </div>
  )
}

// Important formula with highlight
export function Formula({ children, title, className }: { children: string; title?: string; className?: string }) {
  return (
    <div className={cn('my-4', className)}>
      {title && (
        <div className="text-sm font-semibold text-amber-700 mb-2 flex items-center gap-2">
          <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
          {title}
        </div>
      )}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-xl p-5 text-center shadow-sm overflow-x-auto">
        <Latex displayMode size="xl">{children}</Latex>
      </div>
    </div>
  )
}

// Definition box with formula
export function DefinitionBox({ title, formula, explanation }: { title: string; formula: string; explanation?: React.ReactNode }) {
  return (
    <div className="my-4 bg-blue-50 border-2 border-blue-200 rounded-xl overflow-hidden">
      <div className="bg-blue-100 px-4 py-2 border-b border-blue-200">
        <h4 className="font-semibold text-blue-800">{title}</h4>
      </div>
      <div className="p-4">
        {formula && (
          <div className="text-center mb-2 overflow-x-auto">
            <Latex displayMode size="lg">{formula}</Latex>
          </div>
        )}
        {explanation && (
          <p className="text-sm text-blue-700 mt-2">{explanation}</p>
        )}
      </div>
    </div>
  )
}

// Property box
export function PropertyBox({ title, formula, children }: { title: string; formula: string; children?: React.ReactNode }) {
  return (
    <div className="my-4 bg-emerald-50 border-2 border-emerald-200 rounded-xl overflow-hidden">
      <div className="bg-emerald-100 px-4 py-2 border-b border-emerald-200">
        <h4 className="font-semibold text-emerald-800">{title}</h4>
      </div>
      <div className="p-4">
        <div className="text-center overflow-x-auto">
          <Latex displayMode>{formula}</Latex>
        </div>
        {children}
      </div>
    </div>
  )
}

// Theorem box
export function TheoremBox({ title, formula, proof }: { title: string; formula: string; proof?: string }) {
  return (
    <div className="my-4 bg-purple-50 border-2 border-purple-200 rounded-xl overflow-hidden">
      <div className="bg-purple-100 px-4 py-2 border-b border-purple-200">
        <h4 className="font-semibold text-purple-800">{title}</h4>
      </div>
      <div className="p-4">
        <div className="text-center overflow-x-auto">
          <Latex displayMode size="lg">{formula}</Latex>
        </div>
        {proof && (
          <div className="mt-3 text-sm text-purple-700 border-t border-purple-200 pt-3">
            <strong>Démonstration:</strong> {proof}
          </div>
        )}
      </div>
    </div>
  )
}

// Example calculation
export function Calculation({ steps, result }: { steps: string[]; result: string }) {
  return (
    <div className="my-4 bg-slate-50 border rounded-xl p-4 overflow-x-auto">
      <div className="space-y-2">
        {steps.map((step, idx) => (
          <div key={idx} className="text-center">
            <Latex displayMode>{step}</Latex>
          </div>
        ))}
        <div className="border-t-2 border-amber-400 pt-2 mt-2 text-center">
          <Latex displayMode size="lg">{result}</Latex>
        </div>
      </div>
    </div>
  )
}

// Inline math shorthand
export function M({ children }: { children: string }) {
  return <Latex>{children}</Latex>
}

// Display math shorthand
export function D({ children }: { children: string }) {
  return <Latex displayMode>{children}</Latex>
}
