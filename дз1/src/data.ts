export const users: User[] = [
    {
        id: 1,
        name: "Нуркыз",
        age: 16,
        email: "nurkyz@email.com",
        isActive: true
    },
    {
        id: 2,
        name: "Нуркыз",
        age: 16,
        email: "nurkyz@email.com",
        isActive: false
    }, 
    {
        id: 3,
        name: "Нуркыз",
        age: 16,
        email: "nurkyz@email.com",
        isActive: true
    },
     {
        id: 5,
        name: "Нуркыз",
        age: 16,
        email: "nurkyz@email.com",
        isActive: false
    },
     {
        id: 6,
        name: "Нуркыз",
        age: 16,
        email: "nurkyz@email.com",
        isActive: true
    },
     {
        id: 7,
        name: "Нуркыз",
        age: 16,
        email: "nurkyz@email.com",
        isActive: false
    },
]

export type User = {
  id: number
  name: string
  age: number
  email: string
  isActive: boolean
  avatar?: string
}   