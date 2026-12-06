
import { useEffect, useRef, useState } from "react";
import style from "./LeituraOnline.module.css";

import {
    buscarLivros,
    buscarCapitulo
} from "../services/biblia";

const Leitura = () => {
    // ESTADOS
    const [livros, setLivros] = useState([]);
    const [livroSelecionado, setLivroSelecionado] = useState("");
    const [capitulo, setCapitulo] = useState(1);
    const [versiculos, setVersiculos] = useState([]);
    const [versiculoSelecionado, setVersiculoSelecionado] = useState(1);
    const [versiculoInput, setVersiculoInput] = useState("1");

    const [carregandoLivros, setCarregandoLivros] = useState(true);
    const [carregandoCapitulo, setCarregandoCapitulo] = useState(false);
    const [erro, setErro] = useState("");

    // REFERÊNCIA DOS VERSÍCULOS
    const versiculosRef = useRef({});

    // CARREGAR LIVROS
    useEffect(() => {
        const carregarLivros = async () => {
            try {
                setCarregandoLivros(true);
                setErro("");

                const dados = await buscarLivros();

                setLivros(dados);

                if (dados.length > 0) {
                    setLivroSelecionado(dados[0].abbrev.pt);
                }
            } catch (error) {
                console.error(error);
                setErro("Não foi possível carregar os livros da Bíblia.");
            } finally {
                setCarregandoLivros(false);
            }
        };

        carregarLivros();
    }, []);

    // CARREGAR CAPÍTULO
    useEffect(() => {
        if (!livroSelecionado) return;

        const carregarCapitulo = async () => {
            try {
                setCarregandoCapitulo(true);
                setErro("");

                const dados = await buscarCapitulo(
                    livroSelecionado,
                    capitulo
                );

                setVersiculos(dados.verses || []);
                setVersiculoSelecionado(1);
                setVersiculoInput("1");
                versiculosRef.current = {};
            } catch (error) {
                console.error(error);
                setErro("Não foi possível carregar este capítulo.");
                setVersiculos([]);
            } finally {
                setCarregandoCapitulo(false);
            }
        };

        carregarCapitulo();
    }, [livroSelecionado, capitulo]);

    // FOCAR NO VERSÍCULO
    const focarVersiculo = (numero) => {
        setVersiculoSelecionado(numero);
        setVersiculoInput(String(numero));

        setTimeout(() => {
            const elemento = versiculosRef.current[numero];

            if (elemento) {
                elemento.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        }, 50);
    };

    // MUDAR LIVRO
    const mudarLivro = (event) => {
        const novoLivro = event.target.value;

        setLivroSelecionado(novoLivro);
        setCapitulo(1);
        setVersiculoSelecionado(1);
        setVersiculoInput("1");
    };

    // MUDAR CAPÍTULO
    const mudarCapitulo = (event) => {
        const novoCapitulo = Number(event.target.value);

        setCapitulo(novoCapitulo);
        setVersiculoSelecionado(1);
        setVersiculoInput("1");
    };

    // MUDAR VERSÍCULO
    const escolherVersiculo = (event) => {
        const numero = Number(event.target.value);

        if (!numero) return;

        focarVersiculo(numero);
    };

    // DIGITAR VERSÍCULO + ENTER
    const procurarVersiculo = (event) => {
        if (event.key !== "Enter") return;

        const numero = Number(versiculoInput);

        if (!numero) return;

        const existe = versiculos.some(
            (versiculo) => versiculo.number === numero
        );

        if (existe) {
            focarVersiculo(numero);
        } else {
            alert(`O versículo ${numero} não existe neste capítulo.`);
        }
    };

    // PRÓXIMO VERSÍCULO
    const proximoVersiculo = () => {
        const proximo = versiculoSelecionado + 1;

        const existeProximo = versiculos.some(
            (versiculo) => versiculo.number === proximo
        );

        // Ainda existe versículo neste capítulo
        if (existeProximo) {
            focarVersiculo(proximo);
            return;
        }

        // Verificar o livro atual
        const livroAtual = livros.find(
            (livro) => livro.abbrev.pt === livroSelecionado
        );

        if (!livroAtual) return;

        // Avançar para o próximo capítulo
        if (capitulo < livroAtual.chapters) {
            setCapitulo(capitulo + 1);
            return;
        }

        // Avançar para o próximo livro
        const indiceLivro = livros.findIndex(
            (livro) => livro.abbrev.pt === livroSelecionado
        );

        const proximoLivro = livros[indiceLivro + 1];

        if (proximoLivro) {
            setLivroSelecionado(proximoLivro.abbrev.pt);
            setCapitulo(1);
            setVersiculoSelecionado(1);
            setVersiculoInput("1");
        }
    };

    // IR DIRETAMENTE PARA O VERSÍCULO
    const irParaVersiculo = () => {
        const numero = Number(versiculoInput);

        if (!numero) return;

        const existe = versiculos.some(
            (versiculo) => versiculo.number === numero
        );

        if (existe) {
            focarVersiculo(numero);
        } else {
            alert(`O versículo ${numero} não existe neste capítulo.`);
        }
    };
    // NAVEGAR PELOS VERSÍCULOS COM AS SETAS
    const alterarVersiculo = (direcao) => {
        if (versiculos.length === 0) return;

        const numeroAtual = Number(versiculoInput);

        let indiceAtual = versiculos.findIndex(
            (v) => v.number === numeroAtual
        );

        // Se o número digitado não existir, usa o versículo selecionado
        if (indiceAtual === -1) {
            indiceAtual = versiculos.findIndex(
                (v) => v.number === versiculoSelecionado
            );
        }

        if (indiceAtual === -1) indiceAtual = 0;

        const novoIndice = Math.max(
            0,
            Math.min(indiceAtual + direcao, versiculos.length - 1)
        );

        const novoNumero = versiculos[novoIndice].number;

        setVersiculoInput(String(novoNumero));
        focarVersiculo(novoNumero);
    };
    // LIVRO ATUAL
    const livroAtual = livros.find(
        (livro) => livro.abbrev.pt === livroSelecionado
    );

    // CARREGAR LIVROS
    if (carregandoLivros) {
        return (
            <div className={style.loading}>
                <p>Carregando Bíblia...</p>
            </div>
        );
    }

    // INTERFACE
    return (
        <div className={style.container}>

            {/* BARRA SUPERIOR */}
            <div className={style.topBar}>

                <div className={style.navegacao}>

                    {/* LIVRO */}
                    <select
                        className={style.livroSelect}
                        value={livroSelecionado}
                        onChange={mudarLivro}
                        aria-label="Selecionar livro"
                        title={livroAtual?.name || "Selecionar livro"}
                    >
                        {livros.map((livro) => (
                            <option
                                key={livro.abbrev.pt}
                                value={livro.abbrev.pt}
                            >
                                {livro.name}
                            </option>
                        ))}
                    </select>

                    {/* CAPÍTULO */}
                    <select
                        className={style.capituloSelect}
                        value={capitulo}
                        onChange={mudarCapitulo}
                        aria-label="Selecionar capítulo"
                    >
                        {Array.from(
                            { length: livroAtual?.chapters || 1 },
                            (_, index) => (
                                <option
                                    key={index + 1}
                                    value={index + 1}
                                >
                                    {index + 1}
                                </option>
                            )
                        )}
                    </select>

                    {/* VERSÍCULO */}
                    <select
                        className={style.versiculoSelect}
                        value={versiculoSelecionado}
                        onChange={escolherVersiculo}
                        aria-label="Selecionar versículo"
                        disabled={carregandoCapitulo || versiculos.length === 0}
                    >
                        {versiculos.map((versiculo) => (
                            <option
                                key={versiculo.number}
                                value={versiculo.number}
                            >
                                {versiculo.number}
                            </option>
                        ))}
                    </select>

                </div>


                <div className={style.acoes}>
                    <input
                        className={style.irPara}
                        type="number"
                        min="1"
                        value={versiculoInput}
                        onChange={(event) =>
                            setVersiculoInput(event.target.value)
                        }
                        onKeyDown={procurarVersiculo}
                        placeholder="Nº"
                        aria-label="Número do versículo"
                    />

                    <div className={style.controlesVersiculo}>
                        <button
                            type="button"
                            className={style.setaVersiculo}
                            onClick={() => alterarVersiculo(1)}
                            aria-label="Próximo versículo"
                            title="Próximo versículo"
                        >
                            ▲
                        </button>

                        <button
                            type="button"
                            className={style.setaVersiculo}
                            onClick={() => alterarVersiculo(-1)}
                            aria-label="Versículo anterior"
                            title="Versículo anterior"
                        >
                            ▼
                        </button>
                    </div>
                </div>

            </div>

            {/* ERRO */}
            {erro && (
                <div className={style.erro}>
                    {erro}
                </div>
            )}

            {/* TEXTO BÍBLICO */}
            <div className={style.content}>

                {carregandoCapitulo ? (
                    <div className={style.loading}>
                        <p>Carregando capítulo...</p>
                    </div>
                ) : (
                    versiculos.map((versiculo) => (
                        <div
                            key={versiculo.number}
                            ref={(elemento) => {
                                versiculosRef.current[versiculo.number] = elemento;
                            }}
                            className={`
                                ${style.verse}
                                ${versiculoSelecionado === versiculo.number
                                    ? style.verseAtivo
                                    : ""
                                }
                            `}
                            onClick={() => focarVersiculo(versiculo.number)}
                        >
                            <span className={style.number}>
                                {versiculo.number}
                            </span>

                            <span className={style.texto}>
                                {versiculo.text}
                            </span>
                        </div>
                    ))
                )}

            </div>
        </div>
    );
};

export default Leitura;
