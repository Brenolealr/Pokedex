const inputBusca = document.getElementById('input-busca');
const container = document.querySelector('.container')

                        /*BANCO DE DADOS*/
const pokedex = [
    /*BULBASAUR, IVYSAUR E VENOSAUR*/
    {id: '001', nome: 'BULBASAUR', tipo1: 'planta', tipo2: 'toxico'},
    {id: '002', nome: 'IVYSAUR', tipo1: 'planta', tipo2: 'toxico'},
    {id: '003', nome: 'VENOSAUR', tipo1: 'planta', tipo2: 'toxico'},
    /*CHARMANDER, CHARMELEON E CHARIZARD*/
    {id: '004', nome: 'CHARMANDER', tipo1: 'fogo', tipo2: ''},
    {id: '005', nome: 'CHARMELEON', tipo1: 'fogo', tipo2: ''},
    {id: '006', nome: 'CHARIZARD', tipo1: 'fogo', tipo2: 'voador'},
    /*SQUIRTLE, WARTORTLE E BLASTOISE*/
    {id: '007', nome: 'SQUIRTLE', tipo1: 'agua', tipo2: ''},
    {id: '008', nome: 'WARTORTLE', tipo1: 'agua', tipo2: ''},
    {id: '009', nome: 'BLASTOISE', tipo1: 'agua', tipo2: ''},
    /*CATERPIE, METAPOD E BUTTERFREE*/
    {id: '010', nome: 'CATERPIE', tipo1: 'bug', tipo2: ''},
    {id: '011', nome: 'METAPOD', tipo1: 'bug', tipo2: ''},
    {id: '012', nome: 'BUTTERFREE', tipo1: 'bug', tipo2: 'voador'},
    /*WEEDLE, KAKUNA E BEEDRILL*/
    {id: '013', nome: 'WEEDLE', tipo1: 'bug', tipo2: 'toxico'},
    {id: '014', nome: 'KAKUNA', tipo1: 'bug', tipo2: 'toxico'},
    {id: '015', nome: 'BEEDRILL', tipo1: 'bug', tipo2: 'toxico'},
    /*PIDGEY, PIDGEOTTO E PIDGEOT*/
    {id: '016', nome: 'PIDGEY', tipo1: 'normal', tipo2: 'voador'},
    {id: '017', nome: 'PIDGEOTTO', tipo1: 'normal', tipo2: 'voador'},
    {id: '018', nome: 'PIDGEOT', tipo1: 'normal', tipo2: 'voador'},

    /*RATTATA E RATICATE */
    {id: '019', nome: 'RATTATA', tipo1: 'normal', tipo2: ''},
    {id: '020', nome: 'RATICATE', tipo1: 'normal', tipo2: ''},
]

            // FUNÇÃO QUE DESENHA O MOTOR DO SITE
function exibirPokemons(lista){
    container.innerHTML="";
    lista.forEach(poke => {
        const cardHTML = `
            <div class="card ${poke.tipo1}">
                <h1>${poke.id}-${poke.nome}</h1>
                <img src="img-poke/${poke.nome.toLowerCase()}${poke.id}.png" alt="${poke.nome}">
                <div class="tipos">
                    <span class="tag-${poke.tipo1}">${poke.tipo1}</span>
                    ${poke.tipo2 ? `<span class="tag-${poke.tipo2}">${poke.tipo2}</span>` : ''}
                </div>
            </div>
        `;
        container.innerHTML += cardHTML
    });
}

                    /*BUSCA NA ABA DE PESQUISA*/
inputBusca.addEventListener('input', () => {
    const termoBusca = inputBusca.value.toLowerCase();

    const pokemonsFiltrados = pokedex.filter(poke => {
        const nomeParaBusca = poke.nome.toLowerCase();
        const idParaBusca = poke.id.toString();

        return nomeParaBusca.includes(termoBusca) || idParaBusca.includes(termoBusca);
    });

    exibirPokemons(pokemonsFiltrados);
});

exibirPokemons(pokedex)