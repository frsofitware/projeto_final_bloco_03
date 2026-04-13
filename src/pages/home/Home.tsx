import { Link } from 'react-router-dom';
import imagemFarmacia from '../../assets/farmaceutica.png';

function Home() {
  return (
    <>
      <div className="bg-cyan-100 flex justify-center min-h-[80vh] items-center">
        
        <div className='container grid grid-cols-2 w-full max-w-5xl px-8'>
          
          <div className="flex flex-col gap-4 items-center justify-center py-4 text-center">
            <h2 className='text-5xl font-bold text-slate-900'>
                Seja bem vinde!
            </h2>
            <p className='text-xl text-slate-800'>
                Aqui você encontra Medicamentos e Cosméticos!
            </p>

            <div className="flex justify-center mt-2">

              <Link 
                to="/categorias" 
                className='rounded bg-indigo-800 text-white py-2 px-6 hover:bg-indigo-900 transition-colors'
              >
                Ver Categorias
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={imagemFarmacia}
              alt="Imagem Página Home"
              className="w-2/3"
            />
          </div>
          
        </div>
      </div>
    </>
  )
}

export default Home;