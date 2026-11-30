import DbzAPI from "../components/dbz";
import NavigateButton from "../components/navigatebutton";

import Person from "../components/person";

export default function DbzPage(){

    return(
        <div className="dbz-page page">

            <nav className="navegacao">
                <NavigateButton caminho="/filme" nome="Filmes"/>
                <NavigateButton caminho="/" nome="/Pikomon"/>
            </nav>

            <div>
                <Person/>
                <DbzAPI/>
            </div>

        </div>
    )
}