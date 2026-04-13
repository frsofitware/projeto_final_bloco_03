import { useEffect, useState } from "react"
import { PacmanLoader } from "react-spinners"
import type Categoria from "../../../models/Categoria"
import { listar } from "../../../services/Service"
import CardCategorias from "../cardcategorias/CardCategorias"

function ListarCategorias() {
    const [isLoading, setIsLoading] = useState(true)
    const [categorias, setCategorias] = useState<Categoria[]>([])

    async function buscarCategorias() {
        try {
            await listar("/categorias", setCategorias)
        } catch (error) {
            console.error("Erro ao buscar categorias", error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        buscarCategorias()
    }, [])

    return (
        <>
            {isLoading ? (

                <div className="flex justify-center items-center min-h-[80vh] w-full">
                    <PacmanLoader
                        color="#312e81"
                        size={50}
                        speedMultiplier={1.5}
                    />
                </div>
            ) : (
                <div className="flex justify-center w-full min-h-[80vh] bg-gray-50">
                    <div className="container flex flex-col mx-4 py-8">
                        
                        {categorias.length === 0 && (
                            <div className="my-16 text-2xl text-center text-slate-700">
                                Nenhuma categoria foi encontrada.
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {categorias.map((categoria) => (
                                <CardCategorias key={categoria.id} categoria={categoria} />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default ListarCategorias;