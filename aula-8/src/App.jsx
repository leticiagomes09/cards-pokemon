import Card from './Components/Cards'
import './App.css'

function App() {
  const pokemons = [
    {
      id: 1,
      nome: "Pikachu",
      tipo: "Elétrico",
      imagem: "pikachu.png"
    },
    {
      id: 2,
      nome: "Mew",
      tipo: "Pisíquico",
      imagem: "mew.png"
    },
    {
      id: 3,
      nome: "Eevee",
      tipo: "Normal",
      imagem: "eevee.png"
    },
    {
      id: 4,
      nome: "Charmander",
      tipo: "Fogo",
      imagem: "charmander.png"
    }
  ]

  return (
    <div className="card-container">
      {pokemons.map((pokemon) => (
        <Card
          key={pokemon.id}
          nome={pokemon.nome}
          tipo={pokemon.tipo}
          imagem={pokemon.imagem}
        />
      ))}
    </div>
  )
}

export default App