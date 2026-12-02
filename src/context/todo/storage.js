const LS_KEY = "todo-context-v1"

export const loadTodos = () => {
    try {

        const saved = JSON.parse(localStorage.getItem(LS_KEY) || "ntll")
        return Array.isArray(saved) ? saved : null
    } catch (error) {
        return null

    }
}

export const saveTodos = (todos)=>{
    localStorage.setItem(LS_KEY,JSON.stringify(todos))
}