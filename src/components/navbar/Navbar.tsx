import { MagnifyingGlassIcon, UserIcon, ShoppingCartIcon } from "@phosphor-icons/react";
import logoFarmacia from '../../assets/logofarmacia.png';
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className='w-full flex justify-center py-4 bg-indigo-900 text-white shadow-md'>
        
        <div className="container flex justify-between items-center text-lg mx-8">
          
          <Link to="/home" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity">
            <img 
              src={logoFarmacia} 
              alt="Logo da Farmácia" 
              className="h-12" 
            />
          </Link>

          <div className="flex-1 flex justify-center px-12">
            <div className="relative w-full max-w-2xl">
              <input 
                type="text" 
                placeholder="Procurar" 
                className="w-full h-10 pl-4 pr-16 bg-white rounded-lg text-black focus:outline-none placeholder-gray-500"
              />
              <button className="absolute right-1 top-1 bottom-1 bg-blue-600 px-4 rounded-md flex items-center justify-center hover:bg-blue-700 transition-all">
                <MagnifyingGlassIcon size={20} weight="bold" color="white" />
              </button>
            </div>
          </div>

          <div className='flex items-center gap-8'>
            
            <div className='flex gap-6 font-medium'>
              <Link to='/produtos' className='hover:text-blue-300 cursor-pointer transition-colors'>
                Produtos
              </Link>
              <Link to='/categorias' className='hover:text-blue-300 cursor-pointer transition-colors'>
                Categorias
              </Link>
              <Link to='/cadastrarcategoria' className='hover:text-blue-300 cursor-pointer transition-colors'>
                Cadastrar Categoria
              </Link>
            </div>

            <div className="flex gap-5">
              <UserIcon 
                size={32} 
                weight="regular" 
                className="cursor-pointer hover:text-blue-300 transition-colors" 
              />
              <ShoppingCartIcon 
                size={32} 
                weight="regular" 
                className="cursor-pointer hover:text-blue-300 transition-colors" 
              />
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Navbar;