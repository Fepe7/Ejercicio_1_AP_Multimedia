import React from 'react'

export const UseTodos = () => {


    //Creo el estado para la tarea, en modo String[] para que pueda guardar texto
    // Inicialmente es un array vacio
    const [tarea, setTarea] = React.useState<string[]>([])

    const guardarTarea = (valor: string) => {
        //Los tres puntos son para que no se sobreescriba el estado, si no que se agregue al array
        setTarea([...tarea, valor])
    }


    //Le paso un indice para saber cual eliminar
    // En vez de eliminarlo, lo dejo en blanco
    //Despues miro como eliminarlo del todo
    const eliminarTarea = (i: number) => {
        tarea[i] = ''

    }

    const verTarea = () => {
        console.log(tarea)
    }

    return (
        <div>UseTodos</div>
    )





}
