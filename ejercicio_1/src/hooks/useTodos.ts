import React from 'react'

// Defino el tipo de dato To_do
export type To_do = {
    id: number
    texto: string
    hecho: boolean
}


export const useTodos = () => {

    //Creo el estado para la tarea, en modo String[] para que pueda guardar texto
    // Inicialmente es un array vacio
    const [tareas, setTodos] = React.useState<To_do[]>([])


    //Se agrega una nueva tarea
    const addTodo = (valor: string) => {
        const nuevoTodo: To_do = {
            id: tareas.length + 1,
            texto: valor,
            hecho: false
        }
        //Los tres puntos son para que no se sobreescriba el estado, si no que se agregue al array
        setTodos([...tareas, nuevoTodo])
    }


    //Le paso un indice para saber cual eliminar
    //Esto es para el boton de eliminar, no como marcar como hecho
    const removeTodo = (id: number) => {
        setTodos(tareas.filter(tarea => tarea.id !== id))
    }


    //Esto marca como hecha o no hecha la tarea
    const toggleTodo = (id: number) => {

        //Recorre el array de tareas y busca la tarea con el id que le he pasado
        //Si la encuentra, cambia el valor de hecho
        setTodos(
            tareas.map(tarea => tarea.id === id ? {...tarea, hecho: !tarea.hecho} : tarea
            )
        )
    }

    //Limpia las tareas que estan hechas con un filtro que elimina las que estan hechas
    const clearDone = () => {
        setTodos(tareas.filter(todo => !todo.hecho));

    }


    //Retorno el estado y las funciones hechas para usarlas en los componenteees
    return {
        //Props
        tareas,

        //Actions
        addTodo,
        removeTodo,
        toggleTodo,
        clearDone
    }


}
