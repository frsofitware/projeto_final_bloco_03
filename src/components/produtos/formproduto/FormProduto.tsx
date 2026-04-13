import { type ChangeEvent, type SyntheticEvent, useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { atualizar, cadastrar, listar } from "../../../services/Service"
import { ClipLoader } from "react-spinners"
import type Categoria from "../../../models/Categoria"
import type Produto from "../../../models/Produto"

function FormProduto() {
    const navigate = useNavigate()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [categorias, setCategorias] = useState<Categoria[]>([])

    const [categoria, setCategoria] = useState<Categoria>({
        id: 0,
        nome: "",
        produto: []
    })
    
    const [produto, setProduto] = useState<Produto>({} as Produto)

    const { id } = useParams<{ id: string }>()

    async function buscarProdutoPorId(id: string) {
        try {
            await listar(`/produtos/${id}`, setProduto)
        } catch (error: any) {
            alert("Erro ao Buscar Produto")
        }
    }

    async function buscarCategoriaPorId(id: string) {
        try {
            await listar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            alert("Erro ao Buscar Categoria")
        }
    }

    async function buscarCategorias() {
        try {
            await listar(`/categorias`, setCategorias)
        } catch (error: any) {
            alert("Erro ao Buscar Categorias")
        }
    }

    useEffect(() => {
        buscarCategorias()
        if (id !== undefined) {
            buscarProdutoPorId(id)
        }
    }, [id])

    useEffect(() => {
        setProduto({
            ...produto,
            categoria: categoria,
        })
    }, [categoria])

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        const { type, value, name } = e.target
        let valor: string | number = value

        if (['number', 'range'].includes(type) || (!isNaN(Number(value)) && value !== '')) {
            valor = parseFloat(Number(value).toFixed(2))
        }

        setProduto({
            ...produto,
            [name]: valor,
            categoria: categoria,
        })
    }

    function retornar() {
        navigate("/produtos")
    }

    async function gerarNovoProduto(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/produtos`, produto, setProduto)
                alert("Produto atualizado com sucesso")
            } catch (error: any) {
                alert("Erro ao atualizar o Produto!")
            }
        } else {
            try {
                await cadastrar(`/produtos`, produto, setProduto)
                alert("Produto cadastrado com sucesso")
            } catch (error: any) {
                alert("Erro ao cadastrar o Produto!")
            }
        }

        setIsLoading(false)
        retornar()
    }

    return (
        
        <div className="container flex flex-col items-center justify-center mx-auto px-4 py-10 md:py-16">
            
            
            <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg border flex flex-col">
                
                <h1 className="mb-6 text-3xl md:text-4xl text-center font-bold text-slate-900">
                    {id !== undefined ? "Editar Produto" : "Cadastrar Produto"}
                </h1>

                <form className="flex flex-col gap-6" onSubmit={gerarNovoProduto}>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="nome" className="font-semibold text-lg text-slate-800">Nome do Produto</label>
                        <input
                            value={produto.nome || ''}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                            type="text"
                            placeholder="Ex: Sabonete Líquido"
                            name="nome"
                            id="nome"
                            required
                            className="p-3 border-2 rounded-lg border-slate-300 focus:border-indigo-900 outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="preco" className="font-semibold text-lg text-slate-800">Preço do Produto</label>
                        <input
                            value={produto.preco || ""}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                            type="number"
                            step=".01"
                            placeholder="Ex: 15.90"
                            name="preco"
                            id="preco"
                            required
                            className="p-3 border-2 rounded-lg border-slate-300 focus:border-indigo-900 outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="foto" className="font-semibold text-lg text-slate-800">Foto do Produto</label>
                        <input
                            value={produto.foto || ''}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                            type="text"
                            placeholder="URL da imagem"
                            name="foto"
                            id="foto"
                            required
                            className="p-3 border-2 rounded-lg border-slate-300 focus:border-indigo-900 outline-none transition-all"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="categoria" className="font-semibold text-lg text-slate-800">Categoria do Produto</label>
                        <select
                            name="categoria"
                            id="categoria"
                            className="p-3 border-2 rounded-lg border-slate-300 focus:border-indigo-900 outline-none transition-all bg-white"
                            value={categoria.id || ""}
                            onChange={(e) => buscarCategoriaPorId(e.currentTarget.value)}
                            required
                        >
                            <option value="" disabled>Selecione uma Categoria</option>
                            {categorias.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        className="flex justify-center items-center py-3 mt-4 text-lg font-bold rounded-lg text-white bg-indigo-900 hover:bg-indigo-700 transition-all disabled:opacity-50"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ClipLoader color="#ffffff" size={24} />
                        ) : (
                            <span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>
                        )}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default FormProduto;