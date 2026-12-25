import { useState } from 'react'
import { analyticsModules, analyticsMonths } from '../data/content.js'
import ModuleChart from './ModuleChart.jsx'
import MonthChart from './MonthChart.jsx'
import SegmentedControl from './SegmentedControl.jsx'

function AnalyticsCharts({ compact = false }) {
  const [period, setPeriod] = useState('Квартал')

  return (
    <div className={`analytics-panel${compact ? ' analytics-panel--compact' : ''}`}>
      <div className="analytics-panel__top">
        <div>
          <span className="eyebrow">НАВЧАЛЬНА МОДЕЛЬ / 100%</span>
          <h3>Підготовка — це система.</h3>
        </div>
        {!compact && (
          <SegmentedControl value={period} onChange={setPeriod} />
        )}
      </div>
      <p className="analytics-panel__description">
        Ілюстративний розподіл часу між чотирма модулями. Реальна програма залежить від ролі та досвіду кандидата.
      </p>
      <ModuleChart modules={analyticsModules} label="Розподіл умовної програми: профільна підготовка 35%, симуляційні заняття 30%, технічна грамотність 20%, командна взаємодія 15%" />
      {!compact && (
        <MonthChart months={analyticsMonths} label="Умовна розбивка на квартал" />
      )}
      <p className="analytics-panel__footnote">
        40 + 60 + 80 = 180 ГОДИН <span>{period.toUpperCase()} / ДЕМО-ДАНІ</span>
      </p>
    </div>
  )
}

export default AnalyticsCharts
