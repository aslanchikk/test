import { useState } from 'react'
import './TaxCalculator.css'

function TaxCalculator() {
  const [income, setIncome] = useState(100000)
  const [taxSystem, setTaxSystem] = useState('usn_income')
  const [expenses, setExpenses] = useState(0)

  // Расчет налогов для разных систем
  const calculateTax = () => {
    const incomeNum = parseFloat(income) || 0
    const expensesNum = parseFloat(expenses) || 0

    switch (taxSystem) {
      case 'npd':
        // НПД - 4% или 6% в зависимости от типа деятельности
        // Для большинства видов деятельности - 4%
        const npdRate = 0.04
        const npdTax = incomeNum * npdRate
        return {
          tax: npdTax,
          netIncome: incomeNum - npdTax,
          rate: '4%',
          name: 'НПД (Налог на профессиональный доход)'
        }

      case 'usn_income':
        // УСН Доходы - 6% (или 1-5% в регионах)
        const usnIncomeRate = 0.06
        const usnIncomeTax = incomeNum * usnIncomeRate
        return {
          tax: usnIncomeTax,
          netIncome: incomeNum - usnIncomeTax,
          rate: '6%',
          name: 'УСН Доходы'
        }

      case 'usn_income_expenses':
        // УСН Доходы минус Расходы - 15% (или 5-15% в регионах)
        const taxableBase = Math.max(0, incomeNum - expensesNum)
        const usnExpensesRate = 0.15
        const usnExpensesTax = taxableBase * usnExpensesRate
        return {
          tax: usnExpensesTax,
          netIncome: incomeNum - usnExpensesTax,
          rate: '15%',
          name: 'УСН Доходы минус Расходы',
          taxableBase: taxableBase
        }

      case 'osn':
        // ОСН - НДС 20% + НДФЛ 13%
        const vatRate = 0.20
        const ndflRate = 0.13
        const vat = incomeNum * vatRate / (1 + vatRate)
        const incomeWithoutVat = incomeNum - vat
        const ndfl = incomeWithoutVat * ndflRate
        const totalTax = vat + ndfl
        return {
          tax: totalTax,
          netIncome: incomeNum - totalTax,
          rate: 'НДС 20% + НДФЛ 13%',
          name: 'ОСН (Общая система налогообложения)',
          vat: vat,
          ndfl: ndfl
        }

      case 'psn':
        // ПСН - патент, зависит от вида деятельности и региона
        // Упрощенный расчет: средняя стоимость патента на год
        // Для примера: 1% от потенциального дохода (минимум 100 000)
        const potentialIncome = Math.max(incomeNum * 12, 100000)
        const psnTax = potentialIncome * 0.01
        return {
          tax: psnTax / 12, // месячный налог
          netIncome: incomeNum - (psnTax / 12),
          rate: '~1% от потенциального дохода',
          name: 'ПСН (Патентная система)',
          annualTax: psnTax
        }

      default:
        return {
          tax: 0,
          netIncome: incomeNum,
          rate: '0%',
          name: 'Не выбрано'
        }
    }
  }

  const result = calculateTax()

  const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num)
  }

  return (
    <div className="tax-calculator">
      <div className="calculator-container">
        <h2 className="calculator-title">Калькулятор дохода после налогов</h2>
        
        <div className="calculator-inputs">
          <div className="input-group">
            <label htmlFor="income">Доход в месяц:</label>
            <div className="slider-container">
              <input
                type="range"
                id="income"
                min="10000"
                max="5000000"
                step="10000"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                className="income-slider"
              />
              <div className="slider-labels">
                <span>10 000 ₽</span>
                <span>5 000 000 ₽</span>
              </div>
            </div>
            <input
              type="number"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="income-input"
              min="10000"
              max="5000000"
            />
          </div>

          {taxSystem === 'usn_income_expenses' && (
            <div className="input-group">
              <label htmlFor="expenses">Расходы в месяц (для расчета налогооблагаемой базы):</label>
              <input
                type="number"
                id="expenses"
                value={expenses}
                onChange={(e) => setExpenses(e.target.value)}
                className="expenses-input"
                min="0"
                max={income}
              />
              <small className="input-hint">
                Расходы вычитаются из дохода перед расчетом налога
              </small>
            </div>
          )}

          <div className="input-group">
            <label htmlFor="taxSystem">Система налогообложения:</label>
            <select
              id="taxSystem"
              value={taxSystem}
              onChange={(e) => setTaxSystem(e.target.value)}
              className="tax-system-select"
            >
              <option value="npd">НПД (Налог на профессиональный доход) - 4%</option>
              <option value="usn_income">УСН Доходы - 6%</option>
              <option value="usn_income_expenses">УСН Доходы минус Расходы - 15%</option>
              <option value="osn">ОСН (Общая система) - НДС 20% + НДФЛ 13%</option>
              <option value="psn">ПСН (Патентная система) - ~1%</option>
            </select>
          </div>
        </div>

        <div className="calculator-result">
          <div className="result-card income-card">
            <div className="result-label">Доход до налогов</div>
            <div className="result-value income-value">{formatNumber(income)}</div>
          </div>

          <div className="result-arrow">→</div>

          <div className="result-card tax-card">
            <div className="result-label">Налог ({result.rate})</div>
            <div className="result-value tax-value">-{formatNumber(result.tax)}</div>
            {result.vat && (
              <div className="tax-breakdown">
                <small>НДС: {formatNumber(result.vat)}</small>
                <small>НДФЛ: {formatNumber(result.ndfl)}</small>
              </div>
            )}
            {result.annualTax && (
              <div className="tax-breakdown">
                <small>Годовая стоимость патента: {formatNumber(result.annualTax)}</small>
              </div>
            )}
          </div>

          <div className="result-arrow">→</div>

          <div className="result-card net-card">
            <div className="result-label">Доход после налогов</div>
            <div className="result-value net-value">{formatNumber(result.netIncome)}</div>
            <div className="result-percentage">
              {((result.netIncome / income) * 100).toFixed(1)}% от дохода
            </div>
          </div>
        </div>

        {result.taxableBase !== undefined && (
          <div className="taxable-base">
            <strong>Налогооблагаемая база:</strong> {formatNumber(result.taxableBase)}
          </div>
        )}
      </div>
    </div>
  )
}

export default TaxCalculator