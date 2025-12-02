//Qui ci occuperemo di recuperare i dati


//Dichiarazione di una classe
class DataFetcher {    //Classe di utilità (vedi README.md)
    constructor(limit=20){    //20 dati alla volta per pagina    //constructor(offset, limit)
          this.limit = limit;
          this.offset = 0;    //da dove inizia a visualizzare - in questo caso dalla prima pagina
          this.pokemonUrl = 'https://pokeapi.co/api/v2/pokemon?offset=' + this.offset + '&limit=' + this.limit;  //1*
    }

    // metodo per fare la chiamata API
    getData(){

        //const pokemonUrl = 'https://pokeapi.co/api/v2/pokemon?offset=' + this.offset + '&limit=' + this.limit;  //1* posso metterlo come proprietà
        //offset → indica da quale posizione iniziare a leggere i Pokémon. Ad esempio, offset=0 parte dal primo Pokémon, offset=20 parte dal ventunesimo, e così via.
        //limit → indica quanti Pokémon vuoi ricevere in una singola chiamata. Ad esempio, limit=10 ti restituisce 10 Pokémon a partire dall’offset specificato.

        return fetch(this.pokemonUrl)  //2* Adesso mettiamo this.pokemonUrl invece di pokemonUrl
        //fetch(pokemonUrl). Avvia una richiesta HTTP verso l’URL contenuto in pokemonUrl. 
        //→ fetch restituisce una Promise che rappresenta la risposta del server.

        .then(resp => resp.json())  
        //Quando la risposta arriva, viene trasformata in formato JSON. 
        // → resp.json() è anch’esso asincrono e restituisce una Promise con i dati convertiti in oggetto JavaScript.

        // .then(result => console.log(result))
        .then(result => this.prepareData(result))
        //Una volta ottenuto l’oggetto JSON (result), viene passato alla funzione prepareData che hai visto prima.
        //→Qui vengono salvati i riferimenti alla pagina successiva/precedente e restituiti i risultati.

        .catch(err => console.log(err));
        //resp => resp.json() e err => console.log(err), di solito, non cambiano
        //Se qualcosa va storto (ad esempio l’URL non risponde o c’è un errore di rete), l’errore viene catturato e stampato in console. 
        //→ Serve per gestire eventuali problemi senza far “crashare” il programma.

        //In sintesi, questo codice:
          // Scarica i dati da un’API (in questo caso quella dei Pokémon).
          // Converte la risposta in JSON.
          // Passa i dati alla funzione prepareData per estrarre risultati e info di paginazione.
          // Gestisce eventuali errori stampandoli in console.
    }

    
    // metodo per preparare i dati
    prepareData(fetchedData){
    //fetchedData. È l’oggetto che la funzione riceve in ingresso. 
    // Di solito rappresenta una risposta da un’API (ad esempio una chiamata a un server che restituisce dati paginati).

           this.nextPageUrl = fetchedData.next;    //creiamo una variabile 
           //Salva nella proprietà nextPageUrl dell’oggetto corrente (this) il valore della chiave next contenuta in fetchedData.
           //Serve per ricordarsi qual è la prossima pagina da caricare.

           this.previousPageUrl = fetchedData.previous;
           //Stesso discorso, ma per la pagina precedente → Utile per navigare avanti e indietro tra i dati.

           return fetchedData.results; 
           //La funzione restituisce direttamente la lista di risultati contenuta nella proprietà results dell’oggetto fetchedData.
           //→ In pratica, oltre a salvare le informazioni di navigazione, ti dà subito i dati da mostrare.
           
           //In sintesi, la funzione:
           // Riceve un oggetto con dati paginati (fetchedData).
           // Memorizza i link o riferimenti alla pagina successiva e alla pagina precedente.
           // Restituisce l’array di risultati da usare subito (per esempio per mostrarli in una tabella o lista).
    }


    previousPage(){
        if (this.previousPageUrl) {
            this.pokemonUrl = this.previousPageUrl;  //3*
            return this.getData();
                    // return fetch(this.previousPageUrl)    //questo codice è identico a quello di get Data() - vedi 1*
                    // .then(resp => resp.json())  
                    // .then(result => this.prepareData(result))
                    // .catch(err => console.log(err));
        }
    }


    nextPage(){
        if (this.nextPageUrl) {
            this.pokemonUrl = this.nextPageUrl;     //3*
            return this.getData();
                    // return fetch(this.nextPageUrl)       //anche questo codice è identico a quello di get Data(), quindi è meglio riordinare tutto - vedi 1*
                    // .then(resp => resp.json())  
                    // .then(result => this.prepareData(result))
                    // .catch(err => console.log(err));
        } 
    }
}