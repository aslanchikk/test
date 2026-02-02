import { useEffect } from 'react'
import './Header.css'

function Header() {
  useEffect(() => {
    // Плавная прокрутка для якорных ссылок
    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault()
        const targetId = link.getAttribute('href').substring(1)
        const targetElement = document.getElementById(targetId)
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    })
  }, [])

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <a href="#home" className="logo">
            <h1>Хикарыч консультирует по ипшке</h1>
          </a>
          <nav className="nav">
            <a href="#calculator" className="nav-link">Калькулятор</a>
            <a href="#comparison" className="nav-link">Сравнение</a>
            <a href="#services" className="nav-link">Услуги</a>
            <a href="#contact" className="nav-link">Контакты</a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header