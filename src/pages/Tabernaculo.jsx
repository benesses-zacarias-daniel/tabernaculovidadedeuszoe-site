
import { useNavigate } from "react-router-dom";
import style from "./Tabernaculo.module.css";

import Logo from "../assets/logo/log.png";

const Tabernaculo = () => {
    const navigate = useNavigate();

    return (
        <div className={style.container}>

            <div className={style.conteudo}>

                <img
                    src={Logo}
                    alt="Logo do Tabernáculo"
                    className={style.logo}
                />

                <h1>Tabernáculo Vida de Deus - Zoe</h1>

                <div className={style.linha} />

                <p className={style.mensagem}>
                    Seja bem-vindo à Casa de Deus
                </p>

                <span className={style.subMensagem}>
                    Ao Serviço do Senhor Mestre Jesus Cristo
                </span>

            </div>

            {/* Botão discreto para acessar os temas */}
            <button
                className={style.acesso}
                onClick={() => navigate("/tema")}
                aria-label="Acessar área de temas"
                title="Acessar temas"
            >
                Acessar
            </button>

        </div>
    );
};

export default Tabernaculo;
