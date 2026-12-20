import type { User } from './data'

type Props = { user: User}

export function UserCard({user} : Props) {
    return (
        <article className="rounded-xl bg-white p-5 shadow-md transition-transform duration-300 hover:-translate-y-5">
            <h2 className='mb-2 text-xl font-bold text-gray-900'>{user.name}</h2>
            <p className="text-gray-600">Возраст {user.age}</p>
            <p className="text-gray-600">{user.email}</p>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-sm ${
        user.isActive ? 
        'bg-green-100 text-green-700' : 
        'bg-red-100 text-red-700'
        }`}>
        {user.isActive ? 'Активен' : 'Неактивен'}
      </span>
        </article>
    )
}