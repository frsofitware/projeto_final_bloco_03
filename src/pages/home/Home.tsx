import { Link } from 'react-router-dom';
import imagemFarmacia from '../../assets/farmaceutica.png';

function Home() {
  return (
    <>
      <div className="bg-cyan-100 flex justify-center min-h-[80vh] items-center">
        
        <div className='container grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl px-8 gap-8'>
          
          <div className="flex flex-col gap-4 items-center justify-center py-4 text-center">
            <h2 className='text-5xl font-bold text-slate-900'>
                Seja bem vinde!
            </h2>
            <p className='text-xl text-slate-800'>
                Aqui você encontra Medicamentos e Cosméticos!
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <Link 
                to="/produtos" 
                className='rounded bg-teal-600 text-white py-2 px-6 hover:bg-teal-700 transition-colors font-bold'
              >
                Ver Produtos
              </Link>

              <Link 
                to="/cadastrarproduto" 
                className='rounded bg-indigo-800 text-white py-2 px-6 hover:bg-indigo-900 transition-colors font-bold'
              >
                Cadastrar Produto
              </Link>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <img
              src={imagemFarmacia}
              alt="Imagem Página Home"
              className="w-2/3 md:w-3/4"
            />
          </div>
          
        </div>
      </div>
    </>
  )
}

export default Home;