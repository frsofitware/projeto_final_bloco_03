import { useEffect, useState } from 'react'
import { PacmanLoader } from 'react-spinners'
import type Produto from '../../../models/Produto'
import { listar } from '../../../services/Service'
import CardProduto from '../cardprodutos/CardProdutos'
import ModalProduto from '../modalproduto/ModalProduto'

function ListaProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true) 

    async function buscarProdutos() {
        try {
            await listar('/produtos', setProdutos)
        } catch (error: any) {
            console.error('Erro ao listar todos os Produtos!', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        buscarProdutos()
    }, [produtos.length]) 

    return (
        <>
            {isLoading ? (
                <div className="flex justify-center items-center min-h-[80vh] w-full">
                    <PacmanLoader color="#312e81" size={50} speedMultiplier={1.5} />
                </div>
            ) : (
                <div className="flex justify-center w-full min-h-[80vh] bg-gray-50">
                    <div className="container flex flex-col mx-4 py-12">
                        
                        
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12 border-b border-slate-200 pb-6">
                            <h1 className="text-4xl font-bold text-slate-900">
                                Gerenciamento de Produtos
                            </h1>
                            <ModalProduto />
                        </div>

                        {produtos.length === 0 && (
                            <div className="my-16 text-2xl text-center text-slate-700 italic">
                                Nenhum produto foi encontrado no estoque.
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {produtos.map((produto) => (
                                <CardProduto key={produto.id} produto={produto} />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default ListaProdutos