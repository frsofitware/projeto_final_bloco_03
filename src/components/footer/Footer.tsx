import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {

  let data = new Date().getFullYear()

  return (
    <>
      <div className="flex justify-center bg-indigo-900 text-white">
        <div className="container flex flex-col items-center py-4">
          <p className='text-xl font-bold'>
            Farmácia Generation | Copyright: {data}
          </p>
          <p className='text-lg'>Acesse nossas redes sociais</p>
          
          
          <div className='flex gap-4 mt-2'>
            <LinkedinLogoIcon 
              size={48} 
              className="cursor-pointer hover:text-cyan-100 transition-colors" 
            />
            <InstagramLogoIcon 
              size={48} 
              className="cursor-pointer hover:text-cyan-100 transition-colors" 
            />
            <FacebookLogoIcon 
              size={48} 
              className="cursor-pointer hover:text-cyan-100 transition-colors" 
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer