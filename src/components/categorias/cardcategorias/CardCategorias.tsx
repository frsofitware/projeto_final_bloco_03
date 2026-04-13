import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { PencilIcon, TrashIcon } from "@phosphor-icons/react";

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategorias({ categoria }: CardCategoriaProps) {
    return (
        <div className='flex flex-col justify-between overflow-hidden border rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white'>
            <header className='py-2 px-6 bg-indigo-900 text-white font-bold text-2xl'>
                Categoria
            </header>
            
            <p className='p-8 text-3xl h-full'>
                {categoria.nome}
            </p>

            <div className="flex bg-indigo-900 py-3 justify-center gap-10">
                <Link 
                    to={`/editarcategoria/${categoria.id}`}
                    className='text-white hover:text-teal-400 transition-colors'
                >
                    <PencilIcon size={28} />
                </Link>

                <Link 
                    to={`/deletarcategoria/${categoria.id}`}
                    className='text-white hover:text-red-400 transition-colors'
                >
                    <TrashIcon size={28} />
                </Link>
            </div>
        </div>
    );
}

export default CardCategorias;