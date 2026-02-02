import './TaxComparison.css'

function TaxComparison() {
  const taxSystems = [
    {
      name: 'НПД',
      fullName: 'Налог на профессиональный доход',
      rate: '4% или 6%',
      minIncome: 'Нет ограничений',
      maxIncome: '2,4 млн ₽/год',
      pros: [
        'Самый простой способ регистрации',
        'Низкая налоговая ставка',
        'Не нужно вести учет',
        'Можно совмещать с работой по найму'
      ],
      cons: [
        'Ограничение по доходу 2,4 млн ₽/год',
        'Нельзя нанимать сотрудников',
        'Нельзя работать с юр. лицами',
        'Ограниченный список видов деятельности'
      ],
      bestFor: 'Фрилансеры, репетиторы, консультанты'
    },
    {
      name: 'УСН Доходы',
      fullName: 'Упрощенная система (Доходы)',
      rate: '6% (1-5% в регионах)',
      minIncome: 'Нет ограничений',
      maxIncome: '200 млн ₽/год',
      pros: [
        'Простое ведение учета',
        'Низкая налоговая ставка',
        'Можно нанимать сотрудников',
        'Работа с любыми контрагентами'
      ],
      cons: [
        'Нужно вести КУДиР',
        'Нужно сдавать декларацию',
        'Налог платится со всех доходов',
        'Ограничение по доходу 200 млн ₽/год'
      ],
      bestFor: 'Услуги с минимальными расходами'
    },
    {
      name: 'УСН Доходы-Расходы',
      fullName: 'Упрощенная система (Доходы минус Расходы)',
      rate: '15% (5-15% в регионах)',
      minIncome: 'Нет ограничений',
      maxIncome: '200 млн ₽/год',
      pros: [
        'Учитываются расходы',
        'Выгодно при больших расходах',
        'Можно нанимать сотрудников',
        'Работа с любыми контрагентами'
      ],
      cons: [
        'Нужно подтверждать все расходы',
        'Сложнее ведение учета',
        'Выше налоговая ставка',
        'Ограничение по доходу 200 млн ₽/год'
      ],
      bestFor: 'Торговля, производство, услуги с расходами'
    },
    {
      name: 'ОСН',
      fullName: 'Общая система налогообложения',
      rate: 'НДС 20% + НДФЛ 13%',
      minIncome: 'Нет ограничений',
      maxIncome: 'Нет ограничений',
      pros: [
        'Нет ограничений по доходу',
        'Можно работать с НДС',
        'Полный учет всех операций',
        'Подходит для крупного бизнеса'
      ],
      cons: [
        'Высокая налоговая нагрузка',
        'Сложное ведение учета',
        'Нужно сдавать много отчетов',
        'Требуется бухгалтер'
      ],
      bestFor: 'Крупный бизнес, работа с НДС'
    },
    {
      name: 'ПСН',
      fullName: 'Патентная система налогообложения',
      rate: '~1% от потенциального дохода',
      minIncome: 'Нет ограничений',
      maxIncome: '60 млн ₽/год',
      pros: [
        'Фиксированная стоимость патента',
        'Не зависит от реального дохода',
        'Простое ведение учета',
        'Можно нанимать до 15 сотрудников'
      ],
      cons: [
        'Ограниченный список видов деятельности',
        'Патент покупается заранее',
        'Не учитываются реальные расходы',
        'Ограничение по доходу 60 млн ₽/год'
      ],
      bestFor: 'Сезонный бизнес, розничная торговля'
    }
  ]

  return (
    <div className="tax-comparison">
      <div className="container">
        <h2 className="comparison-title">Сравнение систем налогообложения</h2>
        <p className="comparison-subtitle">
          Выберите подходящую систему налогообложения для вашего бизнеса
        </p>

        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Система</th>
                <th>Ставка</th>
                <th>Ограничения</th>
                <th>Плюсы</th>
                <th>Минусы</th>
                <th>Подходит для</th>
              </tr>
            </thead>
            <tbody>
              {taxSystems.map((system, index) => (
                <tr key={index}>
                  <td className="system-name-cell">
                    <div className="system-name">{system.name}</div>
                    <div className="system-full-name">{system.fullName}</div>
                  </td>
                  <td className="rate-cell">
                    <span className="rate-badge">{system.rate}</span>
                  </td>
                  <td>
                    <div className="limit-info">
                      <div><strong>Мин:</strong> {system.minIncome}</div>
                      <div><strong>Макс:</strong> {system.maxIncome}</div>
                    </div>
                  </td>
                  <td className="pros-cell">
                    <ul>
                      {system.pros.map((pro, i) => (
                        <li key={i} className="pro-item">✓ {pro}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="cons-cell">
                    <ul>
                      {system.cons.map((con, i) => (
                        <li key={i} className="con-item">✗ {con}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="best-for-cell">
                    <span className="best-for-badge">{system.bestFor}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="comparison-cards">
          {taxSystems.map((system, index) => (
            <div key={index} className="comparison-card">
              <div className="card-header">
                <h3 className="card-title">{system.name}</h3>
                <div className="card-subtitle">{system.fullName}</div>
                <div className="card-rate">{system.rate}</div>
              </div>
              
              <div className="card-limits">
                <div className="limit-item">
                  <span className="limit-label">Мин. доход:</span>
                  <span className="limit-value">{system.minIncome}</span>
                </div>
                <div className="limit-item">
                  <span className="limit-label">Макс. доход:</span>
                  <span className="limit-value">{system.maxIncome}</span>
                </div>
              </div>

              <div className="card-pros">
                <h4 className="section-title">✓ Преимущества</h4>
                <ul>
                  {system.pros.map((pro, i) => (
                    <li key={i}>{pro}</li>
                  ))}
                </ul>
              </div>

              <div className="card-cons">
                <h4 className="section-title">✗ Недостатки</h4>
                <ul>
                  {system.cons.map((con, i) => (
                    <li key={i}>{con}</li>
                  ))}
                </ul>
              </div>

              <div className="card-best-for">
                <strong>Подходит для:</strong> {system.bestFor}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TaxComparison