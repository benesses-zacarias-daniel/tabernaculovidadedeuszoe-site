import { useState } from "react";

import style from "./Dominical.module.css";
import ensinos from "../data/EscolaDominical.json";

const Dominical = () => {

    const [ensinoAtual, setEnsinoAtual] = useState(0);

    const ensino = ensinos[ensinoAtual];

    const avancar = () => {
        if (ensinoAtual < ensinos.length - 1) {
            setEnsinoAtual(atual => atual + 1);
        }
    };

    const voltar = () => {
        if (ensinoAtual > 0) {
            setEnsinoAtual(atual => atual - 1);
        }
    };

    if (!ensino) {
        return (
            <div className={style.semEnsinos}>
                Nenhum ensino disponível.
            </div>
        );
    }

    return (
        <div className={style.painelEnsinos}>

            <main className={style.corpoEnsinos}>

                {/* TEMA E SUBTEMA */}

                <section className={style.blocoTema}>

                    <h1 className={style.tituloPrincipal}>
                        {ensino.tema}
                    </h1>

                    {ensino.subtema && (
                        <h2 className={style.tituloSecundario}>
                            {ensino.subtema}
                        </h2>
                    )}

                </section>


                {/* REFERÊNCIAS BÍBLICAS */}

                {ensino.livros?.length > 0 && (
                    <section className={style.blocoLivros}>

                        {ensino.livros.map((livro, index) => (
                            <span
                                className={style.livro}
                                key={index}
                            >
                                {livro}
                            </span>
                        ))}

                    </section>
                )}


                {/* CITAÇÕES */}

                <section className={style.listaCitacoes}>

                    {ensino.citacoes?.map((citacao, index) => (

                        <article
                            className={style.blocoCitacao}
                            key={`${ensino.id}-${index}`}
                        >

                            <p className={style.textoOriginal}>
                                “ {citacao.original} ”
                            </p>

                            <p className={style.textoTraduzido}>
                                " {citacao.traducao} "
                            </p>

                            <span className={style.fonteCitacao}>
                                {citacao.referencia}
                            </span>

                        </article>

                    ))}

                </section>

            </main>


            {/* CONTROLOS FLUTUANTES */}

            <nav className={style.controleEnsinos}>

                <button
                    onClick={voltar}
                    disabled={ensinoAtual === 0}
                    className={style.botaoNavegacao}
                    aria-label="Ensino anterior"
                >
                    &#8592;
                </button>

                <span className={style.indicadorEnsino}>
                    {ensinoAtual + 1}/{ensinos.length}
                </span>

                <button
                    onClick={avancar}
                    disabled={ensinoAtual === ensinos.length - 1}
                    className={style.botaoNavegacao}
                    aria-label="Próximo ensino"
                >
                    &#8594;
                </button>

            </nav>

        </div>
    );
};

export default Dominical;