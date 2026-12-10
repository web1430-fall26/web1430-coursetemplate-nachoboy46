import './style.css'
import { initCardAddButtons, initSearchForm, initTabs, initNewDeckForm, initDeckDropdown } from './events'

const searchForm = document.querySelector(".search-form");
initSearchForm(searchForm);
initTabs(document.querySelector(".tab-buttons-section"));
initNewDeckForm(document.querySelector("#deck-form"));
initCardAddButtons(document.querySelector(".card-results-region"));
initDeckDropdown(document.getElementById("deckDropdown"))

//document.querySelector('#app').innerHTML = `
//`
//implement once you finish in index
