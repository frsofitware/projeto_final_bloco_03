import { PencilIcon, TrashIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import type Produto from '../../../models/Produto'

interface CardProdutoProps {
    produto: Produto
}

function CardProduto({ produto }: CardProdutoProps) {

    return (
        <div className="flex flex-col justify-between overflow-hidden bg-white border rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
            
            <div className="flex items-end justify-end pt-4 pr-4 gap-3">
                <Link to={`/editarproduto/${produto.id}`}>
                    <PencilIcon
                        size={28}
                        className="text-slate-400 hover:text-indigo-900 transition-colors"
                    />
                </Link>

                <Link to={`/deletarproduto/${produto.id}`}>
                    <TrashIcon
                        size={28}
                        className="text-slate-400 hover:text-red-500 transition-colors"
                    />
                </Link>
            </div>

    
            <div className="py-4 flex flex-col items-center">
                <img
                    src={produto.foto}
                    className="mt-1 h-44 w-full object-contain"
                    alt={produto.nome}
                />

                <div className="p-4 flex flex-col gap-2 w-full">
                    
                    <p className="text-sm text-center uppercase font-semibold text-slate-500">
                        {produto.categoria?.nome || 'Categoria não definida'}
                    </p>
                    
                    <h3 className="text-xl font-bold text-center uppercase text-slate-900">
                        {produto.nome}
                    </h3>
                    
                    <p className="text-2xl font-bold text-center text-teal-600">
                        {Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                        }).format(produto.preco)}
                    </p>
                </div>
            </div>

        
            <div className="flex flex-wrap mt-auto">
                <button
                    className="flex items-center justify-center w-full py-3 font-bold text-white bg-indigo-900 hover:bg-indigo-700 transition-colors"
                >
                    Comprar
                </button>
            </div>
        </div>
    )
}

export default CardProduto