import type { Metadata } from 'next'
import { RegisterForm } from '@/components/RegisterForm'

export const metadata: Metadata = { title: 'Начать получать заказы', description: 'Начните получать заказы за минуту: телефон и категория. Заявки приходят в Telegram.', alternates: { canonical: '/partner/register' } }

export default function Page() {
  return (
    <>
      <h1>Начать получать заказы</h1>
      <p className="lead">Телефон, категории, район. Всё остальное можно заполнить позже.</p>
      <RegisterForm />
    </>
  )
}
