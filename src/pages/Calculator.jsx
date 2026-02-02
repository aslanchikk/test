import TaxCalculator from '../components/TaxCalculator'
import TaxComparison from '../components/TaxComparison'
import './Calculator.css'

function Calculator() {
  return (
    <div className="calculator-page">
      <TaxCalculator />
      <TaxComparison />
    </div>
  )
}

export default Calculator