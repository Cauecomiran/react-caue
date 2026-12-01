
import { useState } from "react"


export default function PokeCard({req}){
    const [card, setCard] = useState(null)
    
    return(
        <div className="pokemonRandom poke-box card-escolhido">
            <button onClick={()=> setCard(req)}>EU ESCOLHO VOCÊ!</button>

            {!card && <div>Capture seu primeiro PIKOMON</div>}

            {card && 
                <div className="card-conteudo">
                    <div>
                        Nome: {card.name}
                        <img src={card.sprites.front_default}
                        className="poke"
                        width='180'
                        alt="" />
                    </div>

                    <div className="card-stats">
                        <h2>Status</h2>
                        {card.stats.map((stat) => (
                            <div key={stat.stat.name} className="stats-menu">
                                <div className="stat-label">
                                    <span>{stat.stat.name}</span>
                                    <span>{stat.base_stat}</span>
                                </div>
                                
                                <div className="stat-bar">
                                    <div
                                        className="stat-fill"
                                        style={{
                                                width: `${Math.min(stat.base_stat, 150) / 150 * 100}%`,
                                                }}
                                    />
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            }
        </div>
    )}