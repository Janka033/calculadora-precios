'use client'
import { useState, useCallback } from 'react'
import styles from './page.module.css'

interface Fields {
  proveedor: string
  fleteBase: string
  fleteDev: string
  entregaPct: string
  admin: string
  fulfillment: string
  cpaAds: string
  cpaPct: string
  utilidadPct: string
  compPct: string
}

const DEFAULT: Fields = {
  proveedor: '80000',
  fleteBase: '16500',
  fleteDev: '22000',
  entregaPct: '75',
  admin: '',
  fulfillment: '',
  cpaAds: '15000',
  cpaPct: '55',
  utilidadPct: '12',
  compPct: '50',
}

function n(val: string): number {
  return parseFloat(val) || 0
}

function fmt(val: number): string {
  return '$' + Math.round(val).toLocaleString('es-CO')
}

function fmtPct(val: number): string {
  return Math.round(val * 10) / 10 + '%'
}

export default function Home() {
  const [fields, setFields] = useState<Fields>(DEFAULT)

  const set = useCallback((key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields(prev => ({ ...prev, [key]: e.target.value }))
  }, [])

  const proveedor = n(fields.proveedor)
  const fleteDev = n(fields.fleteDev)
  const admin = n(fields.admin)
  const fulfillment = n(fields.fulfillment)
  const cpaAds = n(fields.cpaAds)
  const cpaPct = n(fields.cpaPct) / 100
  const utilidadPct = n(fields.utilidadPct) / 100
  const compPct = n(fields.compPct) / 100

  const cpaCosteado = cpaPct > 0 ? cpaAds / cpaPct : 0
  const costosTotales = proveedor + fleteDev + admin + fulfillment + cpaCosteado
  const precioVenta = utilidadPct < 1 ? costosTotales / (1 - utilidadPct) : costosTotales
  const utilidadMonto = precioVenta - costosTotales
  const precioComparacion = compPct > 0 ? precioVenta / compPct : precioVenta * 2
  const margenReal = precioVenta > 0 ? (utilidadMonto / precioVenta) * 100 : 0

  const reset = () => setFields(DEFAULT)

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <div className={styles.tag}>Dropshipping · Colombia</div>
        <h1 className={styles.title}>Calculadora<br />de Precios</h1>
        <p className={styles.subtitle}>
          Calcula tu precio de venta óptimo basado en costos reales
        </p>
      </div>

      <div className={styles.grid}>
        {/* LEFT — Inputs */}
        <div className={styles.inputs}>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNum}>01</span>
              <span className={styles.sectionTitle}>Producto</span>
            </div>
            <Field label="Precio proveedor" prefix="$" value={fields.proveedor} onChange={set('proveedor')} />
            <Field label="Flete base" prefix="$" value={fields.fleteBase} onChange={set('fleteBase')} hint="Solo referencia" />
            <Field label="Flete con devoluciones" prefix="$" value={fields.fleteDev} onChange={set('fleteDev')} highlight />
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNum}>02</span>
              <span className={styles.sectionTitle}>Operación</span>
            </div>
            <Field label="Entrega sobre despachado" suffix="%" value={fields.entregaPct} onChange={set('entregaPct')} hint="Solo referencia" />
            <Field label="Costos administrativos" prefix="$" value={fields.admin} onChange={set('admin')} placeholder="0" />
            <Field label="Fulfillment" prefix="$" value={fields.fulfillment} onChange={set('fulfillment')} placeholder="0" />
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNum}>03</span>
              <span className={styles.sectionTitle}>Publicidad</span>
            </div>
            <Field label="CPA Ads Manager" prefix="$" value={fields.cpaAds} onChange={set('cpaAds')} />
            <Field label="% ajuste CPA" suffix="%" value={fields.cpaPct} onChange={set('cpaPct')} hint="Ej: 55%" />
            <div className={styles.computed}>
              <span className={styles.computedLabel}>CPA costeado</span>
              <span className={styles.computedVal}>{fmt(cpaCosteado)}</span>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNum}>04</span>
              <span className={styles.sectionTitle}>Margen</span>
            </div>
            <Field label="Utilidad deseada" suffix="%" value={fields.utilidadPct} onChange={set('utilidadPct')} highlight />
            <Field label="% precio comparación" suffix="%" value={fields.compPct} onChange={set('compPct')} hint="Descuento aparente" />
            <div className={styles.computed}>
              <span className={styles.computedLabel}>Costos totales</span>
              <span className={styles.computedVal}>{fmt(costosTotales)}</span>
            </div>
            <div className={styles.computed}>
              <span className={styles.computedLabel}>Utilidad ($)</span>
              <span className={styles.computedVal} style={{ color: 'var(--success)' }}>{fmt(utilidadMonto)}</span>
            </div>
          </section>

          <button className={styles.resetBtn} onClick={reset}>
            Restablecer valores del ejemplo
          </button>
        </div>

        {/* RIGHT — Results */}
        <div className={styles.results}>
          <div className={styles.resultsSticky}>
            <div className={styles.mainResult}>
              <div className={styles.mainResultLabel}>Precio de venta</div>
              <div className={styles.mainResultVal}>{fmt(precioVenta)}</div>
              <div className={styles.mainResultSub}>Margen real: {fmtPct(margenReal)}</div>
            </div>

            <div className={styles.resultGrid}>
              <ResultCard label="Precio de comparación" value={fmt(precioComparacion)} sub={`${n(fields.compPct)}% de descuento aparente`} />
              <ResultCard label="Utilidad por venta" value={fmt(utilidadMonto)} accent="success" />
              <ResultCard label="Costos totales" value={fmt(costosTotales)} />
              <ResultCard label="CPA costeado" value={fmt(cpaCosteado)} />
            </div>

            <div className={styles.breakdown}>
              <div className={styles.breakdownTitle}>Desglose de costos</div>
              {[
                { label: 'Proveedor', val: proveedor },
                { label: 'Flete (con dev.)', val: fleteDev },
                { label: 'Admin', val: admin },
                { label: 'Fulfillment', val: fulfillment },
                { label: 'CPA costeado', val: cpaCosteado },
              ].map(item => (
                <div key={item.label} className={styles.breakdownRow}>
                  <span>{item.label}</span>
                  <div className={styles.breakdownBar}>
                    <div
                      className={styles.breakdownFill}
                      style={{ width: costosTotales > 0 ? `${(item.val / costosTotales) * 100}%` : '0%' }}
                    />
                  </div>
                  <span className={styles.breakdownVal}>{fmt(item.val)}</span>
                </div>
              ))}
            </div>

            <div className={styles.note}>
              <strong>Flete con devoluciones:</strong> ya viene ajustado por el % de devoluciones. Se usa directo en la fórmula.<br /><br />
              <strong>CPA costeado:</strong> CPA Ads ÷ % ajuste. Refleja el costo real por venta efectiva.
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function Field({
  label, prefix, suffix, value, onChange, hint, highlight, placeholder
}: {
  label: string
  prefix?: string
  suffix?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  hint?: string
  highlight?: boolean
  placeholder?: string
}) {
  return (
    <div className={`${styles.field} ${highlight ? styles.fieldHighlight : ''}`}>
      <label className={styles.fieldLabel}>
        {label}
        {hint && <span className={styles.fieldHint}>{hint}</span>}
      </label>
      <div className={styles.fieldInput}>
        {prefix && <span className={styles.fieldPrefix}>{prefix}</span>}
        <input
          type="number"
          value={value}
          onChange={onChange}
          placeholder={placeholder ?? '0'}
          className={styles.input}
          min="0"
        />
        {suffix && <span className={styles.fieldSuffix}>{suffix}</span>}
      </div>
    </div>
  )
}

function ResultCard({ label, value, sub, accent }: {
  label: string
  value: string
  sub?: string
  accent?: string
}) {
  return (
    <div className={styles.resultCard}>
      <div className={styles.resultCardLabel}>{label}</div>
      <div className={styles.resultCardVal} style={accent === 'success' ? { color: 'var(--success)' } : undefined}>
        {value}
      </div>
      {sub && <div className={styles.resultCardSub}>{sub}</div>}
    </div>
  )
}
