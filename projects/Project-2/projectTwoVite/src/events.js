import { fetchCardsByQuery } from "./api";
import { normalizeCardData } from "./normalize";
import { renderCard, showLoading, showError, renderDeck } from "./render";
import { getDecks, createNewDeck, addToDeck } from "./state";

export function initCardAddButtons(resultsRegion){
    resultsRegion.addEventListener("click", function(event){
        const addDeckButton = event.target.closest(".mtg-card");
        if(!addDeckButton){
            return;
        }
        const card = addDeckButton.closest(".mtg-card");
        const deckValue = card.querySelector(".mtg-card-deck-dropdown").value;
        const errorMessage = card.querySelector(".mtg-card-error-message");
        if(deckValue != ""){
            errorMessage.hidden = true;
            errorMessage.setAttribute("aria-hidden", "true");
            console.log(deckValue, card.dataset.cardID);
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

        try{
            const searchInput = document.querySelector(".searchbar");
            const query = searchInput.value;

            const rawData = await fetchCardsByQuery(query);
            const normalizedData = await normalizeCardData(rawData);

            console.log(rawData);
            console.log(normalizedData);

            resultsRegion.textContent="";
            normalizedData.forEach(function(card){
                resultsRegion.appendChild(renderCard(card));
            });
        } catch(error){
            showError(error);
        }
        

        // let cardElements = [];
        // normalizedData.forEach(function(cardObject){
        //     cardElements.push(renderCard(cardObject));
        // });

        // cardElements.forEach(function(cardElement){
        //     document.appendChild(cardElement);
        // });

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
        const shownTab=document.querySelector("#"+tabButton.getAttribute("aria-controls"));
        shownTab.setAttribute("aria-hidden","false");
        shownTab.hidden=false;

        console.log("yeye");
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