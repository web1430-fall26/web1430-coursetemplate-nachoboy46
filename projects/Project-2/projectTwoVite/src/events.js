import { renderCards, showLoading, renderDeck } from "./render";
import { getDecks, createNewDeck, addToDeck } from "./state";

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
    });
}

export function initSearchForm(searchForm){
    searchForm.addEventListener("submit", async function(event){
        event.preventDefault();
        showLoading();
        const resultsRegion = document.querySelector(".card-results-region");
        renderCards(resultsRegion);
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
        const deckDropdown = document.getElementById("deckDropdown");
        const newDeckOption = document.createElement("option");
        newDeckOption.setAttribute("value",deckName);
        newDeckOption.innerText=deckName;
        deckDropdown.appendChild(newDeckOption);
    });
}

export function initDeckDropdown(deckDropdown){
    for(const deckName of getDecks().keys()){
        const newDeckOption = document.createElement("option");
        newDeckOption.value=deckName;
        newDeckOption.textContent=deckName;
        deckDropdown.appendChild(newDeckOption);
    }
    deckDropdown.addEventListener("change", function(event){
        renderDeck(event.target.value);
    });
}