import {UseCounter} from "../hooks/useCounter.ts";
import {useState} from "react";

export const CounterCard = () => {

    const {conteo, incrementarConteo, reducirConteo, resetearConteo, establecerConteo} = UseCounter()
    const [valorInput, setValorInput] = useState("");

    return (

        <>
            <div id={"Contenedor_contador"}
                 className={"flex-col border  border-white rounded-2xl w-full h-full"}>

                <h1 className={"font-bold text-2xl m-5"}>Contador</h1>

                {/*contador de la apliaccion*/}
                <span className={"text-8xl flex justify-center"}>{conteo}</span>

                <div className={"flex m-5"}>
                    {/*Se suma uno al contador*/}
                    <button className={"bg-blue-500 p-3 rounded rounded-l"} onClick={() => incrementarConteo(1)}>+1</button>
                    {/*Se resetea el contador a 0*/}
                    <button className={"bg-indigo-500 ml-3 p-3 rounded rounded-l"} onClick={() => reducirConteo(1)}>-1</button>
                    {/*Se resta uno al contador*/}
                    <button className={"bg-gray-500 ml-3 p-3 rounded rounded-l"} onClick={() => resetearConteo()}>Resetear</button>
                </div>


                <div className={"pl-5 pb-5"}>
                    {/*Asigna a valorInput el valor que se ponga en el input*/}
                    <input placeholder={"Nuevo valor"} className={"rounded-xl border border-gray-500 p-3"}
                           value={valorInput} id={"valor_nuevo"} onChange={e => setValorInput(e.target.value)}>
                    </input>

                    {/*Recoge el valor de la variable valorInput y lo pasa a número para establecer el conteo*/}
                    <button className={"bg-green-700 ml-3 p-3 rounded rounded-l"} onClick={() => establecerConteo(Number(valorInput))}>Establecer</button>
                </div>
            </div>
        </>
    )
}
