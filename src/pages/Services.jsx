import PaymentButton from '../components/PaymentButton'
import './Services.css'

function Services() {
  // Функция для извлечения цены из строки
  const parsePrice = (priceString) => {
    const numbers = priceString.replace(/\s/g, '').match(/\d+/)
    return numbers ? parseInt(numbers[0]) : 5000
  }

  const services = [
    {
      id: 1,
      title: 'Регистрация ИП',
      description: 'Полное сопровождение процесса регистрации индивидуального предпринимателя',
      price: 'от 5 000 ₽',
      features: [
        'Подготовка документов',
        'Подача заявления',
        'Консультации по выбору ОКВЭД',
        'Получение документов'
      ]
    },
    {
      id: 2,
      title: 'Выбор системы налогообложения',
      description: 'Помощь в выборе оптимальной налоговой системы для вашего бизнеса',
      price: 'от 3 000 ₽',
      features: [
        'Анализ деятельности',
        'Сравнение систем',
        'Расчет налоговой нагрузки',
        'Рекомендации'
      ]
    },
    {
      id: 3,
      title: 'Ведение учета и отчетности',
      description: 'Консультации по ведению учета и сдаче отчетности',
      price: 'от 2 000 ₽/мес',
      features: [
        'Консультации по учету',
        'Помощь в подготовке отчетов',
        'Проверка документов',
        'Связь с налоговой'
      ]
    },
    {
      id: 4,
      title: 'Налоговое планирование',
      description: 'Оптимизация налоговой нагрузки и законное снижение налогов',
      price: 'от 10 000 ₽',
      features: [
        'Анализ текущей ситуации',
        'Разработка стратегии',
        'Оптимизация расходов',
        'Снижение налогов'
      ]
    },
    {
      id: 5,
      title: 'Консультации по ведению бизнеса',
      description: 'Стратегические и операционные консультации',
      price: 'от 2 500 ₽/час',
      features: [
        'Бизнес-планирование',
        'Анализ рынка',
        'Финансовое планирование',
        'Управление рисками'
      ]
    },
    {
      id: 6,
      title: 'Закрытие ИП',
      description: 'Помощь в процедуре закрытия индивидуального предпринимательства',
      price: 'от 4 000 ₽',
      features: [
        'Подготовка документов',
        'Подача заявления',
        'Сдача финальной отчетности',
        'Получение документов'
      ]
    }
  ]

  return (
    <div className="services">
      <section className="services-hero">
        <div className="container">
          <h1>Наши услуги</h1>
          <p>Комплексное консультирование по всем вопросам индивидуального предпринимательства</p>
        </div>
      </section>

      <section className="services-list">
        <div className="container">
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-header">
                  <h3>{service.title}</h3>
                  <div className="service-price">{service.price}</div>
                </div>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <PaymentButton
                  amount={parsePrice(service.price)}
                  description={service.title}
                  serviceId={service.id}
                  onSuccess={(paymentId) => {
                    console.log('Payment successful:', paymentId)
                    alert('Оплата успешно обработана! Мы свяжемся с вами.')
                  }}
                  onError={(error) => {
                    console.error('Payment error:', error)
                    alert('Произошла ошибка при обработке платежа')
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="payment-note">
        <div className="container">
          <div className="payment-note-content">
            <h2>💳 Оплата услуг</h2>
            <p>В ближайшее время на сайте будет доступна онлайн-оплата через эквайринг. 
               Пока вы можете связаться с нами для уточнения способа оплаты.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services