import TaxCalculator from '../components/TaxCalculator'
import TaxComparison from '../components/TaxComparison'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Хикарыч консультирует по ипшке</h1>
            <p className="hero-subtitle">
              Помогаем начинающим и опытным предпринимателям успешно вести бизнес
            </p>
          </div>
        </div>
      </section>

      <section id="calculator">
        <TaxCalculator />
      </section>

      <section id="comparison">
        <TaxComparison />
      </section>

      <section className="services-section" id="services">
        <div className="container">
          <h2 className="section-title">Наши услуги</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📋</div>
              <h3>Регистрация ИП</h3>
              <p>Полное сопровождение процесса регистрации индивидуального предпринимателя</p>
              <div className="service-price">от 5 000 ₽</div>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Выбор системы налогообложения</h3>
              <p>Помощь в выборе оптимальной налоговой системы для вашего бизнеса</p>
              <div className="service-price">от 3 000 ₽</div>
            </div>
            <div className="service-card">
              <div className="service-icon">📝</div>
              <h3>Ведение учета и отчетности</h3>
              <p>Консультации по ведению учета и сдаче отчетности</p>
              <div className="service-price">от 2 000 ₽/мес</div>
            </div>
            <div className="service-card">
              <div className="service-icon">💼</div>
              <h3>Налоговое планирование</h3>
              <p>Оптимизация налоговой нагрузки и законное снижение налогов</p>
              <div className="service-price">от 10 000 ₽</div>
            </div>
            <div className="service-card">
              <div className="service-icon">📈</div>
              <h3>Консультации по ведению бизнеса</h3>
              <p>Стратегические и операционные консультации</p>
              <div className="service-price">от 2 500 ₽/час</div>
            </div>
            <div className="service-card">
              <div className="service-icon">🔒</div>
              <h3>Закрытие ИП</h3>
              <p>Помощь в процедуре закрытия индивидуального предпринимательства</p>
              <div className="service-price">от 4 000 ₽</div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container">
          <h2 className="section-title">Свяжитесь с нами</h2>
          <div className="contact-grid">
            <div className="contact-info-card">
              <div className="contact-icon">📧</div>
              <h3>Email</h3>
              <p>info@hikaruch-ip.ru</p>
            </div>
            <div className="contact-info-card">
              <div className="contact-icon">📱</div>
              <h3>Телефон</h3>
              <p>+7 (999) 123-45-67</p>
            </div>
            <div className="contact-info-card">
              <div className="contact-icon">🕒</div>
              <h3>Время работы</h3>
              <p>Пн-Пт: 9:00 - 18:00<br />Сб-Вс: Выходной</p>
            </div>
            <div className="contact-info-card">
              <div className="contact-icon">📍</div>
              <h3>Адрес</h3>
              <p>г. Москва, ул. Примерная, д. 1</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home