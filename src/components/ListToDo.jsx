
import React, { useState } from 'react'

import { useRecoilState, useSetRecoilState } from 'recoil'
import { todosState } from '../state/counterState'
export default function ListToDo() {

    const [todos, setTodos] = useRecoilState(todosState)
    const [todo, setTodo] = useState({ name: "", completed: false })

    const handleOchange = (e) => {
        setTodo({ ...todo, [e.target.name]: e.target.value })
        console.log(todo);
    }

    const handleAdd = () => {

    }

    const handleDelete = () => {

    }


    const handleUpdate = () => {

    }
    return (
        <div>
            <input type="text" placeholder='Add to do' onChange={handleOchange}/>
            todos: {todos.map((todo, index) => <p key={index}>{todo.name} {todo.completed ? "Done" : "Undone"}</p>)}
        </div>
    )
}
