
import './App.css'
import {CounterCard} from "./components/CounterCard.tsx";
import {TodoCard} from "./components/TodoCard.tsx";


function App() {
    return (
        <>
            <main className="bg-gray-950 min-h-screen text-white">
                <div className="mx-auto max-w-6xl px-4 py-10">
                    <h1 className="text-3xl font-bold mb-6">React + TS + Hooks
                        + Tailwind</h1>
                    <p className="text-grey-600 mb-8">
                        Cada tarjeta usa su propio <code className="fontmono">custom hook</code> para manejar estado y
                        acciones.
                    </p>
                    <div className="grid gap-6 md:grid-cols-2 items-start">
                        <div className={"col-span-1"}>
                            <CounterCard/>
                        </div>
                        <div className={"col-span-1"}>
                            <TodoCard/>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default App
