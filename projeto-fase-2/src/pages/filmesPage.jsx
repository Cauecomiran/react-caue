import BuscarFilme from "../components/BuscaFilme";
import Filme from "../components/Filme";
import NavigateButton from "../components/navigatebutton";



export default function FilmesPage(){


    return(
        <section>
            <div className="page">
                <nav className="navegacao">
                    <NavigateButton caminho="/dbz" nome="Dragon Ball Z"/>
                    <NavigateButton caminho="/" nome="PIKOMON"/>
                </nav>

                <h1>
                    Filmes!
                </h1>

                <div className="filme-container">
                    <Filme/>
                    <BuscarFilme/>
                </div>

            </div>
        </section>
    )
}