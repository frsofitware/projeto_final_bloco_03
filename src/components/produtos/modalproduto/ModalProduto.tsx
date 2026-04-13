import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import FormProduto from '../formproduto/FormProduto';
import { PlusIcon } from "@phosphor-icons/react";

function ModalProduto() {
    return (
        <>
            <Popup
                trigger={

                    <button className='flex items-center gap-2 px-6 py-2.5 bg-teal-500 text-white rounded-lg shadow-md hover:bg-teal-400 transition-all duration-300 font-bold text-lg'>
                        <PlusIcon size={24} weight="bold" />
                        Cadastrar novo produto
                    </button>
                }
                modal
                contentStyle={{
                    border: 'none',
                    borderRadius: '1rem',
                    padding: '0',
                    width: 'fit-content',
                    maxWidth: '90vw',
                    backgroundColor: 'transparent'
                }}
                overlayStyle={{
                    background: 'rgba(0, 0, 0, 0.6)', 
                    backdropFilter: 'blur(4px)'
                }}
            >
                <div className="max-h-[90vh] overflow-y-auto rounded-2xl scrollbar-thin">
                    <FormProduto />
                </div>
            </Popup>
        </>
    );
}

export default ModalProduto;