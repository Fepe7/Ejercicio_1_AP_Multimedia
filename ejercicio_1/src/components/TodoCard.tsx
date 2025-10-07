import {useTodos} from "../hooks/useTodos.ts";
import {useState} from "react";


export const TodoCard = () => {


    const {tareas, addTodo, removeTodo, toggleTodo, clearDone} = useTodos();


    // Estado para guardar el texto que escribe el usuario en el input de tareas
    const [texto_tarea, setTodos] = useState("");


    return (

        <>
            <div className={"border border-white rounded-2xl p-5 flex flex-col w-full max-w-3xl"} id={"contenedor_tareas"}>

                <h3 className={"text-2xl pb-2 font-bold"}>Tareas</h3>

                {/* Creo un input para añadir las tareas, con el value del estado texto_tarea
                    y un onChange para que cada vez que cambie el input, se actualice el estado */}
                <div className="flex mb-4">
                    <input value={texto_tarea} className={"border border-white rounded rounded-l px-2 py-2 flex-1"}
                           id={"texto"} placeholder={"Añade una tarea"}
                           onChange={e => setTodos(e.target.value)}>
                    </input>

                    <button className={"bg-blue-600 text-white rounded rounded-l ml-3 p-2"} id={"boton_añadir"}
                            onClick={() => addTodo(texto_tarea)}>Añadir
                    </button>
                </div>

                <div id={"lista_tareas"}>
                    {
                        // Recorro el array de tareas y las muestro en un div
                        tareas.map(tarea => (
                            <div key={tarea.id}
                                 className={"flex items-center space-x-2 mb-2 border border-white rounded rounded-l p-3 pr-4"}>
                                <input type="checkbox" checked={tarea.hecho}
                                       onChange={() => toggleTodo(tarea.id)}
                                       className="form-checkbox h-5 w-5 text-blue-600 accent-blue-300"
                                ></input>

                                {/*Si la tarea está hecha, le aplico la clase line-through para que se vea tachada y como placeholder*/}
                                <span className={tarea.hecho ? "line-through text-gray-400" : ""} placeholder={tarea.hecho ? tarea.texto : undefined}>
                                  {tarea.hecho ? tarea.texto : tarea.texto}
                                </span>                                <button className={"bg-red-700 text-white rounded rounded-l ml-auto p-1 "}
                                        onClick={() => removeTodo(tarea.id)}>Eliminar
                                </button>
                            </div>
                        ))
                    }
                </div>
                <button className={"bg-gray-700 text-white rounded rounded-l p-2 mt-5 ml-auto self-end"} id={"boton_limpiar"}
                        onClick={() => clearDone()}>Limpiar tareas hechas
                </button>
            </div>
        </>


    )


}
