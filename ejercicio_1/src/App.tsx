import {useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
    return (
        <>

            <body className={"bg-black"}>

                <header>
                    <h1 className={"text-4xl mb-10 ml-5 mt-5 font-bold text-white"}>React + TS + Hooks + Tailwind</h1>
                    <h3 className={"text-2xl mb-5 ml-5 text-white"}>Cada tarjeta usa su propia custom hook para manejar
                        estados y acciones</h3>
                </header>

                <div className={"flex-col left-1/2 items-center border border-white rounded-lg m-5 p-5 w-2/5"}>
                    <h1 className={"text-white text-xl font-bold"}>Contador</h1>
                </div>

                <div className={"flex flex-col right-1/2 items-center"}></div>


            </body>


        </>
    )
}

export default App
