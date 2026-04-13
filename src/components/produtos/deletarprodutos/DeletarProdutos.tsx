import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { deletar, listar } from "../../../services/Service"
import type Produto from "../../../models/Produto"
import { ClipLoader } from "react-spinners"
import { XIcon, CheckCircleIcon } from "@phosphor-icons/react" // Importação dos ícones

function DeletarProduto() {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [produto, setProduto] = useState<Produto>({} as Produto)
    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await listar(`/produtos/${id}`, setProduto)
        } catch (error: any) {
            alert('Produto não encontrado!')
            retornar()
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function deletarProduto() {
        setIsLoading(true)
        try {
            await deletar(`/produtos/${id}`)
            alert('Produto apagado com sucesso!')
        } catch (error) {
            alert('Erro ao apagar o produto')
        }
        setIsLoading(false)
        retornar()
    }

    function retornar() {
        navigate("/produtos")
    }

    return (
        <div className='container flex flex-col items-center pt-24 min-h-[80vh] mx-auto px-4'>
            <h1 className='text-3xl md:text-4xl text-center py-4'>Deletar Produto</h1>
            <p className='text-center font-semibold mb-6 text-base md:text-lg'>
                Você tem certeza de que deseja apagar o produto a seguir?
            </p>
            
            <div className='w-full max-w-md overflow-hidden border rounded-2xl shadow-xl bg-white'>
                <header className='px-6 py-2 text-2xl font-bold text-white bg-indigo-900'>
                    Produto
                </header>
                
                <p className='p-8 text-3xl text-center capitalize'>
                    {produto.nome}
                </p>
                
                <div className="flex">
                    <button
                        className='flex items-center justify-center w-full py-3 bg-red-400 text-white hover:bg-red-500 transition-colors'
                        onClick={retornar}
                    >
                        <XIcon size={32} weight="bold" />
                    </button>
                    <button
                        className='flex items-center justify-center w-full bg-indigo-400 text-white hover:bg-indigo-500 transition-colors'
                        onClick={deletarProduto}
                        disabled={isLoading}
                    >
                        {isLoading ? 
                            <ClipLoader color="#ffffff" size={24} /> : 
                            <CheckCircleIcon size={32} weight="bold" />
                        }
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeletarProduto;