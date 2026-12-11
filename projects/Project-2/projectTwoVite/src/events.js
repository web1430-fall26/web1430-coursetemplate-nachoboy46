import { renderCards, showLoading, renderDeck, renderDropdown } from "./render";
import { getDecks, createNewDeck, addToDeck, getCardCountFromDeck, deleteDeck } from "./state";
import { deckDropdown } from "./const";

export function initCardAddButtons(resultsRegion){
    resultsRegion.addEventListener("click", function(event){
        const addDeckButton = event.target.closest(".mtg-card");
        if(!addDeckButton){
            return;
        }
        const card = addDeckButton.closest(".mtg-card");
        const deckValue = document.getElementById("deckDropdown").value;
        const errorMessage = card.querySelector(".mtg-card-error-message");
        if(deckValue != ""){
            errorMessage.hidden = true;
            errorMessage.setAttribute("aria-hidden", "true");
            addToDeck(deckValue, card.dataset.cardID);
        } else {
            errorMessage.hidden = false;
            errorMessage.setAttribute("aria-hidden", "false");
        }

        const cardCount = getCardCountFromDeck(deckValue, card.dataset.cardID);
        card.querySelector(".mtg-card-count").textContent = `Your deck contains ${cardCount} copies of this card`;
    });
}

export function initSearchForm(searchForm){
    searchForm.addEventListener("submit", async function(event){
        event.preventDefault();
        showLoading();
        renderCards();
    });
}

export function initTabs(tabButtonsSection){
    tabButtonsSection.addEventListener("click",function(event){
        const tabButton = event.target.closest(".tab-button");
        if(!tabButton){
            return;
        }
        const tabButtons = tabButtonsSection.querySelectorAll(".tab-button");
        tabButtons.forEach(function(currentButton){
            currentButton.setAttribute("aria-selected","false");
            const shownTab=document.querySelector("#"+currentButton.getAttribute("aria-controls"));
            shownTab.setAttribute("aria-hidden","true");
            shownTab.hidden=true;
        });
        tabButton.setAttribute("aria-selected","true");
        const shownTabID = "#"+tabButton.getAttribute("aria-controls");
        const shownTab=document.querySelector(shownTabID);
        shownTab.setAttribute("aria-hidden","false");
        shownTab.hidden=false;
        if(shownTabID === "#cards-tab"){
            renderCards();
        } else {
            renderDeck(document.getElementById("deckDropdown").value);
        }
    });
}

export function initNewDeckForm(deckForm){
    deckForm.addEventListener("submit", function(event){
        event.preventDefault();
        const deckInput = deckForm.querySelector("#deck-name-input");
        const deckName = deckInput.value.trim();
        if(!deckName){
            return;
        }
        createNewDeck(deckName);
        deckInput.value = "";
        renderDropdown();
    });
}

export function initDeckDropdown(deckDropdown){
    renderDropdown();
    deckDropdown.addEventListener("change", function(event){
        if(document.getElementById("cards-tab").getAttribute("aria-hidden") === "true"){
            renderDeck(event.target.value);
        } else {
            renderCards();
        }
        
    });
}

export function initDeleteDeckButton(deleteDeckButton){
    deleteDeckButton.addEventListener("click", function(){
        const deckName = deckDropdown.value;
        if(deckName != ""){
            deleteDeck(deckName);
        }
        renderDropdown();
        renderDeck("");
    });
}

export function initCardPreviews(deck){
    deck.addEventListener("pointerover",function(event){
        const preview = event.target.closest(".mtg-card-preview");
        if(!preview || (event.relatedTarget && preview.contains(event.relatedTarget))){ //the part after the || just makes it so it doesn't go away if you hover over the full card
            return;
        }
        const hiddenCard = preview.querySelector(".mtg-full-card");
        hiddenCard.hidden = false;
        hiddenCard.setAttribute("aria-hidden","false");
    });

    deck.addEventListener("pointerout",function(event){
        const preview = event.target.closest(".mtg-card-preview");
        if(!preview || (event.relatedTarget && preview.contains(event.relatedTarget))){
            return;
        }
        const fullCard = preview.querySelector(".mtg-full-card");
        fullCard.hidden = true;
        fullCard.setAttribute("aria-hidden", "true");
    });
}