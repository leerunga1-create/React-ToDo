import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react'
import { ACTIONS } from './todo/action'
import { mockData } from './todo/mockData'
import { todoReducer } from './todo/reducer'
import { loadTodos, saveTodos } from './todo/storage'
import { createTodoActions } from './todo/useTodoAction'

const TodoContext = createContext()


export const TodoProvider = ({ children }) => {
    const [todos, dispatch] = useReducer(todoReducer, [])
    const idRef = useRef(3)

    useEffect(() => {
        const saved = loadTodos()
        const initial = saved ?? mockData

        dispatch({
            type: ACTIONS.INIT,
            todos: initial
        })

        const maxId = initial.reduce((max, t) => Math.max(max, t.id), -1);
        idRef.current = maxId + 1
    }, [])


    useEffect(() => {
        saveTodos((todos))
    }, [todos])

    const actions = createTodoActions(dispatch, idRef)

    return (
        <TodoContext.Provider value={{ todos, ...actions }}>
            {children}
        </TodoContext.Provider>
    )
}

export const useTodoStore = () => {

    const v = useContext(TodoContext)
    if (!v) throw new Error(`useTodoStore must be used within TodoProvider`)
    return v
}