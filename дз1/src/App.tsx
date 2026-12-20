import { useState } from 'react'
import { users } from './data'
import { UserCard } from './UserCard'
import './App.css'

function App() {
  const [onlyActive, setOnlyActive] = useState<boolean>(false)

  const filterUsers = onlyActive ? users.filter(user => user.isActive) : users

  return (
    <main>
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-5 text-3xl font-bold text-gray-900">
          Пользователи
        </h1>

        <button
          onClick={() => setOnlyActive(!onlyActive)}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white transition-colors hover:bg-blue-700"
        >
          {onlyActive ? 'Показать всех' : 'Показать только активных'}
        </button>

        <div className="mt-8 grid gap-5 grid-cols-3">
          {filterUsers.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
    </main>
  )
}

export default App
