console.log('Ecco pagination');

//Qui disegneremo le schedette per la user interface

const fetcher = new DataFetcher();  //per ora non metto limiti

//fetcher.getData().then(pokemon => console.log(pokemon));
fetcher.getData().then(displayPokemon);

function displayPokemon(pokeArray){

    const container = document.getElementById('pokemon-container');
    container.innerHTML = '';   //perché si azzeri la lista prima di aggiungere dei dati

    for (const pokemon of pokeArray) {

        const pokeP = document.createElement('p');
        pokeP.appendChild(document.createTextNode(pokemon.name));
        container.appendChild(pokeP);
        
    }
}

const previousButton = document.getElementById('previous-btn');
previousButton.addEventListener('click', previousButtonClicked)

function previousButtonClicked(){
        fetcher.previousPage().then(displayPokemon);
}


const nextButton = document.getElementById('next-btn');
nextButton.addEventListener('click', nextButtonClicked)

function nextButtonClicked(){
        fetcher.nextPage().then(displayPokemon);
}