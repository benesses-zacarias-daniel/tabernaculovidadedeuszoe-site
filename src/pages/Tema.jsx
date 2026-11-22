import Logo from "../assets/logo/log.png";
import Img from "../components/img/Img";
import style from "./Tema.module.css";

import tema from "../data/Temas.json";
import { useEffect, useState } from "react";

const Tema = () => {

    const [temaD, setTemaD] = useState(0);

    useEffect(() => {
        setTemaD(6);
    }, []);

    return (
        <div className={style.container}>
            <div className={style.area_info}>

                <Img src={Logo} className={style.logo} />
                <h2 className={style.tab_nome}>
                    Tabernáculo Vida de Deus - Zoe
                </h2>
                <div className={style.tema}>

                    <div className={style.linhaTema}>
                        <span className={style.foco}>
                            {tema[temaD].tema}
                        </span>
                        {tema[temaD].subtema && (<span className={style.tituloTema}>
                            {tema[temaD].subtema}
                        </span>)}

                    </div>

                </div>
            </div>
            {/* <div>
                " but what we really ought to go to church was, was to find Christ "
                59-0414 - Thirsting For Life
            </div>
            <div>
                " mas aquilo pelo qual realmente devemos ir à igreja é para encontrar Cristo "
            </div>
            <div>
                "go to church every day, every day that you can, every day that they have service, go. Attend your church; be real loyal."
                53-0513 - God's Provided Way
            </div>
            <div>
                "vá à igreja todos os dias, todos os dias que puder, todos os dias em que houver culto, vá. Frequente a sua igreja, seja verdadeiramente leal."
            </div>
            <div>
                you just go to church to worship till you can expel all your guilt and shame, and throw all the world and its gloom out of your heart, and let Christ come in
                59-0414 - Thirsting For Life
            </div>
            <div>
                "você apenas vai à igreja para adorar até que você possa expulsar toda a sua culpa e vergonha, e jogar todo o mundo e sua escuridão fora do seu coração, e deixe Cristo entrar"
            </div> */}
            <div className={style.referencia_biblicas}>

                <div>
                    {/* 
                    <h1 className={style.livros}>
                        {
                            tema[temaD].livros.map((livro, pos) => {
                                return (

                                    <li key={pos}>
                                        {livro}
                                    </li>
                                )
                            })
                        }
                    </h1> */}

                </div>

            </div>

            <div className={style.footer}>
                # Ao Serviço do Senhor Mestre Jesus Cristo
            </div>

        </div>
    )
}

export default Tema;