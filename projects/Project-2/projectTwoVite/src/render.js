import { getDecks, fetchDeck, getCardCountFromDeck } from "./state";
import { fetchCardFromID, fetchCardsByQuery } from "./api";
import { normalizeSingleCard, normalizeCardData } from "./normalize";
import { deckDropdown } from "./const";
import { initCardPreviews } from "./events";

export function showLoading() {
    const resultsRegion = document.querySelector(".card-results-region");
    resultsRegion.textContent = '';
    const loader = document.createElement('div');
    loader.className = 'loader';
    resultsRegion.appendChild(loader);
}

export function showError(message) {
    const resultsRegion = document.querySelector(".card-results-region");
    resultsRegion.textContent = '';
    const errorMessage = document.createElement('p');
    errorMessage.className='status-error';
    errorMessage.innerText = message;
    resultsRegion.appendChild(errorMessage);
}

export function renderCard(cardObject){
    const cardEl = document.createElement("article");
    cardEl.className = "mtg-card";
    cardEl.dataset.cardID = cardObject.id;

    const nameEl = document.createElement("h2");
    nameEl.className = "mtg-card-name";
    nameEl.innerText = cardObject.name;
    cardEl.appendChild(nameEl);
    
    const costEl = document.createElement("p");
    costEl.className = "mtg-card-cost";
    costEl.innerText = cardObject.cost;
    cardEl.appendChild(costEl);

    // if(cardObject.colors.length > 0){
    //     const colorsEl = document.createElement("p");
    //     colorsEl.className = "mtg-card-colors"
    //     let colors = "";
    //     cardObject.colors.forEach(function(color){
    //         colors += color;
    //     });
    //     colorsEl.innerText = colors;
    //     cardEl.appendChild(colorsEl);
    // }

    const imageEl = document.createElement("img"); //adapt this to work for double sided cards
    imageEl.className = "mtg-card-image";
    imageEl.src = cardObject.art;
    imageEl.alt = `${cardObject.name} card art`;
    cardEl.appendChild(imageEl);

    const typeEl = document.createElement("p");
    typeEl.className = "mtg-card-type";
    typeEl.innerText = cardObject.type;
    cardEl.appendChild(typeEl);

    const textEl = document.createElement("p");
    textEl.className = "mtg-card-text";
    textEl.innerText = cardObject.text;
    cardEl.appendChild(textEl);

    const addButtonEl = document.createElement("button");
    addButtonEl.className="mtg-card-deck-add-button";
    addButtonEl.innerText="Add to deck";
    cardEl.appendChild(addButtonEl);

    const errorMessageEl = document.createElement("span");
    errorMessageEl.className="mtg-card-error-message";
    errorMessageEl.textContent="Please select a deck";
    errorMessageEl.hidden = true;
    errorMessageEl.setAttribute("aria-hidden","true");
    cardEl.appendChild(errorMessageEl);

    const cardCountEl = document.createElement("span");
    cardCountEl.className="mtg-card-count";
    let cardCount = getCardCountFromDeck(deckDropdown.value, cardObject.id);
    cardCountEl.textContent=`Your deck contains ${cardCount} copies of this card`;
    //cardCountEl.hidden = true;
    //cardCountEl.setAttribute("aria-hidden","true");
    cardEl.appendChild(cardCountEl);

    return cardEl;
}

function renderFullCard(cardObject){
    const cardEl = document.createElement("article");
    cardEl.className = "mtg-full-card";
    cardEl.dataset.cardID = cardObject.id;

    const nameEl = document.createElement("h2");
    nameEl.className = "mtg-card-name";
    nameEl.innerText = cardObject.name;
    cardEl.appendChild(nameEl);
    
    const costEl = document.createElement("p");
    costEl.className = "mtg-card-cost";
    costEl.innerText = cardObject.cost;
    cardEl.appendChild(costEl);

    // if(cardObject.colors.length > 0){
    //     const colorsEl = document.createElement("p");
    //     colorsEl.className = "mtg-card-colors"
    //     let colors = "";
    //     cardObject.colors.forEach(function(color){
    //         colors += color;
    //     });
    //     colorsEl.innerText = colors;
    //     cardEl.appendChild(colorsEl);
    // }

    const imageEl = document.createElement("img"); //adapt this to work for double sided cards
    imageEl.className = "mtg-card-image";
    imageEl.src = cardObject.art;
    imageEl.alt = `${cardObject.name} card art`;
    cardEl.appendChild(imageEl);

    const typeEl = document.createElement("p");
    typeEl.className = "mtg-card-type";
    typeEl.innerText = cardObject.type;
    cardEl.appendChild(typeEl);

    const textEl = document.createElement("p");
    textEl.className = "mtg-card-text";
    textEl.innerText = cardObject.text;
    cardEl.appendChild(textEl);

    return cardEl;
}

export function renderDropdown(){
    deckDropdown.innerText="";
    const defaultOption = document.createElement("option");
    defaultOption.innerText = ("Select...");
    defaultOption.value = "";
    deckDropdown.appendChild(defaultOption);
    for(const deckName of getDecks().keys()){
        const newDeckOption = document.createElement("option");
        newDeckOption.value=deckName;
        newDeckOption.textContent=deckName;
        deckDropdown.appendChild(newDeckOption);
    }
}

export async function renderCards(){
    try{
        const resultsRegion = document.querySelector(".card-results-region");
        const searchInput = document.querySelector(".searchbar");
        const query = searchInput.value;
        const rawData = await fetchCardsByQuery(query);
        const normalizedData = await normalizeCardData(rawData);
        resultsRegion.textContent="";
        normalizedData.forEach(function(card){
            resultsRegion.appendChild(renderCard(card));
        });
    } catch(error){
        showError(error);
    }
}

export function renderCardPreview(cardObject){
    const cardEl = document.createElement("article");
    cardEl.className = "mtg-card-preview";
    cardEl.dataset.cardID = cardObject.id;

    const nameEl = document.createElement("span");
    nameEl.className = "mtg-card-name";
    nameEl.innerText = cardObject.name;
    cardEl.appendChild(nameEl);

    const fullCard = renderFullCard(cardObject);
    fullCard.setAttribute("aria-hidden", "true");
    fullCard.hidden = true;
    cardEl.appendChild(fullCard);

    return cardEl;
}

export function renderDeck(deckName){
    const deck = document.createElement("article");
    deck.className = "deck";
    const deckResultsRegion = document.querySelector(".deck-results-region");
    deckResultsRegion.innerText="";
    if(deckName === ""){
        return;
    }
    const deckList = fetchDeck(deckName);
    deckList.forEach(async function(cardID){
        const cardData = await fetchCardFromID(cardID);
        const cardDataNormalized = await normalizeSingleCard(cardData);
        deck.appendChild(renderCardPreview(cardDataNormalized));
    });
    initCardPreviews(deck);
    deckResultsRegion.appendChild(deck);
}
