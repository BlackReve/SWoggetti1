let persona = {
    nome: "Davide",
    cognome: "Reveane",
    età: 28,

    presentati: function(){
        console.log(`Ciao sono ${this.nome} ${this.cognome} ed ho ${this.età} anni`);
        
    }

}

persona.presentati()