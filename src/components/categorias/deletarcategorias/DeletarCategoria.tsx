import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ClipLoader } from "react-spinners"
import { XIcon, CheckIcon } from "@phosphor-icons/react"
import type Categoria from "../../../models/Categoria"
import { deletar, listar } from "../../../services/Service"

function DeletarCategoria() {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await listar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            retornar()
        }
    }

    useEffect(() => {
        if (id !== undefined) { buscarPorId(id) }
    }, [id])

    async function deletarCategoria() {
        setIsLoading(true)
        try {
            await deletar(`/categorias/${id}`)
            alert('Categoria apagada com sucesso')
        } catch (error) {
            alert('Erro ao apagar a categoria')
        }
        setIsLoading(false)
        retornar()
    }

    function retornar() { navigate("/categorias") }

    return (
        <div className='container flex flex-col items-center pt-45 min-h-[80vh] mx-auto px-4'>
            <h1 className='py-4 text-4xl text-center'>Deletar Categoria</h1>
            <p className='mb-6 text-lg font-semibold text-center'>
                Você tem certeza de que deseja apagar a categoria a seguir?
            </p>
            
            <div className='w-full max-w-md overflow-hidden border rounded-2xl shadow-xl bg-white'>
                <header className='px-6 py-2 text-2xl font-bold text-white bg-indigo-900'>
                    Categoria
                </header>
                
                <p className='p-8 text-3xl text-center capitalize'>{categoria.nome}</p>
                
                <div className="flex">
                    <button
                        className='flex items-center justify-center w-full py-3 bg-red-400 text-white hover:bg-red-500 transition-colors'
                        onClick={retornar}
                    >
                        <XIcon size={32} weight="bold" />
                    </button>
                    <button
                        className='flex items-center justify-center w-full bg-indigo-400 text-white hover:bg-indigo-500 transition-colors'
                        onClick={deletarCategoria}
                        disabled={isLoading}
                    >
                        {isLoading ? <ClipLoader color="#ffffff" size={24} /> : <CheckIcon size={32} weight="bold" />}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeletarCategoria;