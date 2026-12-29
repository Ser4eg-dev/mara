import { analyticsModules } from '../data/content.js'
import ModuleChart from './ModuleChart.jsx'

function AnalyticsCharts() {
  return (
    <div className="analytics-panel analytics-panel--compact">
      <ModuleChart modules={analyticsModules} label="Розподіл умовної програми: профільна підготовка 35%, симуляційні заняття 30%, технічна грамотність 20%, командна взаємодія 15%" />
      <p className="analytics-panel__footnote">
        40 + 60 + 80 = 180 ГОДИН <span>КВАРТАЛ / ДЕМО-ДАНІ</span>
      </p>
    </div>
  )
}

export default AnalyticsCharts
