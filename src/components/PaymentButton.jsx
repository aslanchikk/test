/**
 * Компонент для будущей интеграции платежной системы (эквайринг)
 * 
 * Этот компонент подготовлен для интеграции с платежными системами:
 * - ЮKassa (Яндекс.Касса)
 * - Сбербанк Эквайринг
 * - Тинькофф Эквайринг
 * - Другие платежные системы
 * 
 * Пример использования:
 * <PaymentButton 
 *   amount={5000} 
 *   description="Консультация по регистрации ИП"
 *   onSuccess={(paymentId) => console.log('Payment successful:', paymentId)}
 *   onError={(error) => console.error('Payment error:', error)}
 * />
 */

import { useState } from 'react'
import './PaymentButton.css'

function PaymentButton({ 
  amount, 
  description, 
  serviceId,
  onSuccess, 
  onError 
}) {
  const [isLoading, setIsLoading] = useState(false)

  const handlePayment = async () => {
    setIsLoading(true)
    
    try {
      // TODO: Интеграция с платежной системой
      // Пример структуры для будущей интеграции:
      
      // const response = await fetch('/api/payment/create', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     amount,
      //     description,
      //     serviceId,
      //     returnUrl: window.location.origin + '/payment/success',
      //     cancelUrl: window.location.origin + '/payment/cancel'
      //   })
      // })
      
      // const paymentData = await response.json()
      // window.location.href = paymentData.paymentUrl
      
      // Временная заглушка
      setTimeout(() => {
        setIsLoading(false)
        if (onSuccess) {
          onSuccess('mock-payment-id-' + Date.now())
        }
        alert(`Оплата на сумму ${amount} ₽ будет обработана после интеграции платежной системы`)
      }, 1000)
      
    } catch (error) {
      setIsLoading(false)
      if (onError) {
        onError(error)
      } else {
        alert('Произошла ошибка при обработке платежа')
      }
    }
  }

  return (
    <button 
      className={`payment-button ${isLoading ? 'loading' : ''}`}
      onClick={handlePayment}
      disabled={isLoading}
    >
      {isLoading ? (
        <>
          <span className="spinner"></span>
          Обработка...
        </>
      ) : (
        <>
          💳 Оплатить {amount} ₽
        </>
      )}
    </button>
  )
}

export default PaymentButton