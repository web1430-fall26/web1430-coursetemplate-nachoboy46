let decks = new Map();

function loadDecks(){
    const saved = localStorage.getItem("decks");
    if(saved){
        decks = new Map(JSON.parse(saved));
    } else {
        decks = new Map();
    }
}

function saveDecks(){
    const storedDecks = JSON.stringify(Array.from(decks.entries()));
    localStorage.setItem("decks",storedDecks);
}

export function createNewDeck(deckName){
    loadDecks();
    if(!decks.has(deckName)){
        decks.set(deckName,[]);
    } else {
        throw new Error("Deck already exists");
    }
    
    saveDecks();
}

export function deleteDeck(deckName){
    loadDecks();
    if(decks.has(deckName)){
        decks.delete(deckName);
    } else {
        throw new Error("Deck does not exist");
    }
    saveDecks();
}

export function getDecks(){
    loadDecks();
    return decks;
}

export function addToDeck(deckName,cardID){
    loadDecks();
    if(decks.has(deckName)){
        decks.get(deckName).push(cardID);
    } else {
        throw new Error(`Error: invalid key`);
    }
    saveDecks();
}

export function removeFromDeck(deckName,cardID){
    loadDecks();
    if(decks.has(deckName)){
        let cards = decks.get(deckName);
        const index = cards.findIndex(function(card){
            return card === cardID;
        });
        if (index !== -1){
            cards.splice(index,1);
        } else {
            throw new Error(`Error: no card in deck with taht name`);
        }
    } else {
        throw new Error(`Error: invalid key`);
    }
    saveDecks();
}

export function fetchDeck(deckName){
    loadDecks();
    return decks.get(deckName);
}

export function getCardCountFromDeck(deckName, cardID){
    const deck = fetchDeck(deckName);
    if(!deck){
        return 0;
    }
    return deck.filter(function(_cardID){
        return _cardID === cardID;
    }).length;
}