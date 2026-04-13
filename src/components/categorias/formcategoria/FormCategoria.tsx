import { useEffect, useState, type ChangeEvent, type SyntheticEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { atualizar, cadastrar, listar } from "../../../services/Service";

function FormCategoria() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: '', produto: [] });
  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try { await listar(`/categorias/${id}`, setCategoria) } 
    catch (error: any) { retornar(); }
  }

  useEffect(() => {
    if (id !== undefined) { buscarPorId(id) }
  }, [id])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({ ...categoria, [e.target.name]: e.target.value })
  }

  async function gerarNovaCategoria(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    if (id !== undefined) {
      try {
        await atualizar(`/categorias`, categoria, setCategoria)
        alert('Categoria atualizada!')
      } catch (error: any) { alert('Erro ao atualizar') }
    } else {
      try {
        await cadastrar(`/categorias`, categoria, setCategoria)
        alert('Categoria cadastrada!')
      } catch (error: any) { alert('Erro ao cadastrar') }
    }

    setIsLoading(false)
    retornar();
  }

  function retornar() { navigate("/categorias") }

  return (
    <div className="container flex flex-col items-center pt-45 min-h-[80vh] mx-auto px-4">
      <h1 className="my-8 text-4xl text-center font-bold">
        {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
      </h1>

      <form className="flex flex-col w-full max-w-md gap-6 bg-white p-8 rounded-2xl shadow-lg border" onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="font-semibold text-lg">Nome da Categoria</label>
          <input
            type="text"
            placeholder="Ex: Cosméticos"
            id='nome'
            name='nome'
            className="p-3 border-2 rounded-lg border-slate-300 focus:border-indigo-900 outline-none transition-all"
            required
            value={categoria.nome || ''}
            onChange={atualizarEstado}
          />
        </div>
        <button
          className="flex justify-center py-3 text-lg font-bold rounded-lg text-white bg-indigo-900 hover:bg-indigo-700 transition-all disabled:opacity-50"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? <ClipLoader color="#ffffff" size={24} /> : <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;