import {useState} from "react";

export const UseCounter = () => {

    //Creo el estado para el conteo
    const [conteo, setConteo] = useState<number>(0)

    //Creo la funcion para incrementar el conteo
    const incrementarConteo = (valor: number) => {
        setConteo(conteo + valor)
    }


    const reducirConteo = (valor: number) => {
        setConteo(conteo - valor)
    }

    const establecerConteo = (valor: number) => {
        setConteo(valor)
    }


    const resetearConteo = () => {
        setConteo(0)
    }
    //Retorno el estado y la funcion para incrementar el conteo, para poder usarlos en otros componentes
    return{
        //Propiedades
        conteo,

        //Actions
        incrementarConteo,
        reducirConteo,
        resetearConteo,
        establecerConteo



    }




}
