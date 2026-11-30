# Pitch

## Description
 I will be building the EDH Deck Builder App, which allows users to search through and filter magic the gathering cards. 
 Furthermore, users will be able to input a card name (like a commander), and see what cards synergize well with it,
 based off it's inclusion rate in decks.

## Problem

This just makes building decks a lot more convenient. When I build decks, I have to switch between a whole bunch of Sites. I use moxfield 
for the decklist itself, and I use EDHrec to see what cards are good, and 

## Features
1. View and filter MTG cards
2. Create and maintain custom decks
3. Check card synergies
4. Export deck list
5. View deck price

## API source
This project will use data from two different APIs.
The first API is the scryfall API, for magic the gathering card text and rules and images and stuff.
The second API will be the Archidekt API. Archidekt is a popular site where users can create decklists.
The first API Scryfall works great and I forsee no issues with it.
The second API Archidekt is still in beta, and has a request limit of about 60 decks a minute, which is rough.
I feel like this would be enough to get a very baseline feel of the most popular cards for specific commanders. Some of the
more niche cards might be missed, but I think it'd be good enough for just like the top 5 most popular synergies or something.

The JSON exmaples will be put at the end, as they are large.

## Tech Stack Decisions
I will be using mostly vanilla JS for this, as I am most familiar with that, but may use vue for some of the more complex things or 
things that I want to look really pretty.

## Sketch
Included in this same directory

## Data starter:
I will be storing deck data in the local storage, which is just a class that has a list of card ids and a name, as well as potentially a color identity and a price.

Scryfall, normalizing "Clash of wills"
{art:  "https://cards.scryfall.io/normal/front/6/6/665ee42f-8d76-4f8b-9dd3-7455a90f0da7.jpg?1783938353"
colors: ['U']
cost: "{X}{U}"
id: "665ee42f-8d76-4f8b-9dd3-7455a90f0da7"
name: "Clash of Wills"
printing: "ori"
text: "Counter target spell unless its controller pays {X}."
type: "Instant"}

Archidekt data won't need to be stored, as it's just used for the synergy feature, but here's an example of the deck data. Likely I would grab about 50-100 of these over a minute or so and identify ids that come up frequently between all of them, excluding common ids like sol ring, path to exile, and more.

Archidekt, normalizing "https://archidekt.com/api/decks/28844885/"

Deck: [153930,156172,122279,154436,120280,38421,89650,108109,156118,108295,43069,121742,113220,137437,136188,43100,102436,81740,149852,133854,150563,35995,78112,153941,141484,127879,140695,154467,114068,149157,86952,48426,101150,104571,155579,153304,116122,157612,156083,122225,157626,157477,155976,155868,155652,155942,122248,122247,81513,91794,156090,37303,142826,122249,135513,40053,122240,157462,59171,94500,116174,157617,157433,157446,132008,156005,91652,91655,150191,150209,104525,114013,104501,156778,114356,91654,91656,91678,91681,91679,156782,156779,91651,91677,102281,91649,156781,102284,86658,102282,86652,91648,86656,91647,156780,86654,119501,102283,102280,95319]

## Data Viability:

Scryfall:
CORS: access-control-allow-origin: *

2 requests up up to 175 cards per second

I must credit scryfall in my app

Data can vary depedning on certain things (like if the card is double sided or single sided), but is fully standardized.

Archidekt:

CORS: access-control-allow-origin: http://localhost:3000

40-80 requests per minute

No formal attribution rules published, still in beta

Data sometimes rough around the edges, not fully standardized, as it is still in beta


{
    "id": 28844885,
    "name": "Tam, the Possibiliy",
    "createdAt": "2026-11-30T05:03:35.884973Z",
    "updatedAt": "2026-11-30T05:41:42.133759Z",
    "deckFormat": 3,
    "edhBracket": null,
    "game": null,
    "description": "",
    "viewCount": 36,
    "featured": "https://card-images.archidekt.com/art/front/6/5/6529d399-677e-45a6-ac3e-12a0b10f6c37.webp",
    "customFeatured": "",
    "hasPrimer": false,
    "private": false,
    "unlisted": false,
    "theorycrafted": false,
    "points": 0,
    "userInput": 0,
    "owner": {
        "id": 177330,
        "username": "LadyCharizard",
        "avatar": "https://storage.googleapis.com/topdekt-user/avatars/default/avatar_colorless.svg",
        "frame": null,
        "ckAffiliate": "",
        "tcgAffiliate": "",
        "referrerEnum": null
    },
    "commentRoot": 28922335,
    "editors": null,
    "parentFolder": 251024,
    "bookmarked": false,
    "categories": [
        {
            "id": 370694581,
            "name": "Commander",
            "isPremier": true,
            "includedInDeck": true,
            "includedInPrice": true
        },
        {
            "id": 370694740,
            "name": "Planeswalker",
            "isPremier": false,
            "includedInDeck": true,
            "includedInPrice": true
        },
        {
            "id": 370696999,
            "name": "Creature",
            "isPremier": false,
            "includedInDeck": true,
            "includedInPrice": true
        },
        {
            "id": 370700236,
            "name": "Sorcery",
            "isPremier": false,
            "includedInDeck": true,
            "includedInPrice": true
        },
        {
            "id": 370700128,
            "name": "Artifact",
            "isPremier": false,
            "includedInDeck": true,
            "includedInPrice": true
        },
        {
            "id": 370700709,
            "name": "Enchantment",
            "isPremier": false,
            "includedInDeck": true,
            "includedInPrice": true
        },
        {
            "id": 370702832,
            "name": "Land",
            "isPremier": false,
            "includedInDeck": true,
            "includedInPrice": true
        }
    ],
    "deckTags": [],
    "playgroupDeckUrl": null,
    "cardPackage": null,
    "deckHelp": null,
    "cards": [
        {
            "id": 3713203685,
            "categories": [
                "Planeswalker"
            ],
            "companion": false,
            "flippedDefault": false,
            "label": ",#656565",
            "modifier": "Normal",
            "quantity": 1,
            "customCmc": null,
            "removedCategories": null,
            "createdAt": "2026-11-30T05:04:27.119212Z",
            "updatedAt": "2026-11-30T05:04:27.119234Z",
            "deletedAt": null,
            "notes": null,
            "card": {
                "id": 153930,
                "artist": "Tyler Jacobson",
                "tcgProductId": 706971,
                "ckFoilId": 331572,
                "ckNormalId": 331530,
                "cmEd": null,
                "scgSku": "SGL-MTG-FRA-242-ENN",
                "scgFoilSku": "SGL-MTG-FRA-242-ENF",
                "cardTraderSku": "401590",
                "collectorNumber": "242",
                "multiverseid": 0,
                "mtgoFoilId": 0,
                "mtgoNormalId": 155630,
                "uid": "bc3c096f-7f6c-474c-a2c8-75d3e6ddd6f5",
                "displayName": null,
                "releasedAt": "2026-10-02",
                "contentWarning": false,
                "edition": {
                    "editioncode": "fra",
                    "editionname": "Reality Fracture",
                    "editiondate": "2026-10-02",
                    "editiontype": "expansion",
                    "mtgoCode": "fra"
                },
                "flavor": "",
                "games": [],
                "options": [
                    "Normal",
                    "Foil"
                ],
                "scryfallImageHash": "1788329317",
                "oracleCard": {
                    "id": 52668,
                    "cmc": 6,
                    "colorIdentity": [
                        "Red"
                    ],
                    "colors": [
                        "Red"
                    ],
                    "edhrecRank": 7201,
                    "faces": [],
                    "layout": "normal",
                    "uid": "71620e92-45a4-49cb-94d5-348013ecf886",
                    "legalities": {
                        "alchemy": "legal",
                        "legacy": "legal",
                        "oldschool": "not_legal",
                        "modern": "legal",
                        "vintage": "legal",
                        "oathbreaker": "legal",
                        "1v1": "legal",
                        "historicbrawl": "legal",
                        "competitivebrawl": "legal",
                        "premodern": "not_legal",
                        "historic": "legal",
                        "commander": "legal",
                        "paupercommander": "not_legal",
                        "gladiator": "legal",
                        "explorer": null,
                        "brawl": "legal",
                        "penny": "not_legal",
                        "pioneer": "legal",
                        "duel": "legal",
                        "pauper": "not_legal",
                        "standard": "legal",
                        "future": "legal",
                        "predh": "not_legal",
                        "timeless": "legal",
                        "canlander": "legal",
                        "tlr": "not_legal"
                    },
                    "manaCost": "{4}{R}{R}",
                    "manaProduction": {
                        "W": null,
                        "U": null,
                        "B": null,
                        "R": null,
                        "G": null,
                        "C": null
                    },
                    "name": "Ajani Unrelenting",
                    "power": "",
                    "salt": 0.34,
                    "subTypes": [
                        "Ajani"
                    ],
                    "superTypes": [
                        "Legendary"
                    ],
                    "keywords": [],
                    "oTags": [
                        "activated ability",
                        "burn creature",
                        "burst draw",
                        "creature count matters",
                        "cycle-fra-lorwyn-five",
                        "discard outlet",
                        "ditch hand",
                        "draw engine",
                        "gives haste",
                        "passive ability",
                        "power boost to all",
                        "repeatable creature tokens",
                        "repeatable removal",
                        "sweeper-one-sided",
                        "synergy-planeswalker",
                        "synergy-token-creature",
                        "triggered ability",
                        "wheel-one-sided"
                    ],
                    "inheritedTags": [
                        "burn",
                        "card advantage",
                        "cycle",
                        "draw",
                        "removal",
                        "removal-burn",
                        "removal-creature",
                        "repeatable card advantage",
                        "repeatable draw",
                        "repeatable token generator",
                        "sweeper",
                        "synergy-token",
                        "wheel"
                    ],
                    "text": "Whenever you activate a loyalty ability, create a 2/2 colorless Wizard Soldier creature token named Cadet.\n+1: Creatures you control get +1/+0 and gain haste until end of turn.\n\u22122: Discard your hand, then draw a card for each creature you control.\n\u22123: Ajani deals 4 damage to each creature except for tokens you control.",
                    "tokens": [
                        "53327"
                    ],
                    "toughness": "",
                    "types": [
                        "Planeswalker"
                    ],
                    "loyalty": "5",
                    "canlanderPoints": null,
                    "isPDHCommander": false,
                    "defaultCategory": "Tokens",
                    "gameChanger": false,
                    "extraTurns": false,
                    "tutor": false,
                    "massLandDenial": false,
                    "twoCardComboSingelton": false,
                    "twoCardComboIds": [],
                    "atomicCombos": [],
                    "potentialCombos": [],
                    "lang": "en"
                },
                "owned": 0,
                "pinnedStatus": 0,
                "prices": {
                    "ck": 12.99,
                    "ckfoil": 13.99,
                    "ckMinimum": 12.99,
                    "cm": 9.77,
                    "cmfoil": 19.0,
                    "cmMinimum": 8.99,
                    "mtgo": 2.48,
                    "mtgofoil": 0.0,
                    "mtgoMinimum": 2.37,
                    "tcg": 7.02,
                    "tcgfoil": 9.45,
                    "tcgMinimum": 7.02,
                    "scg": 12.99,
                    "scgfoil": 12.99,
                    "scgMinimum": 12.99,
                    "mp": 6.83,
                    "mpfoil": 7.47,
                    "mpMinimum": 6.83,
                    "tcgLand": 0.0,
                    "tcgLandFoil": 0.0,
                    "tcgLandMinimum": 0.0,
                    "cardTrader": 9.63,
                    "cardTraderFoil": 11.59,
                    "cardTraderMinimum": 9.63,
                    "cs": 6.58,
                    "csfoil": 8.05,
                    "csMinimum": 6.58
                },
                "rarity": "mythic",
                "globalCategories": []
            }
        },
        {
            "id": 3713202601,
            "categories": [
                "Commander"
            ],
            "companion": false,
            "flippedDefault": false,
            "label": ",#656565",
            "modifier": "Normal",
            "quantity": 1,
            "customCmc": null,
            "removedCategories": null,
            "createdAt": "2026-11-30T05:03:35.919978Z",
            "updatedAt": "2026-11-30T05:03:35.920010Z",
            "deletedAt": null,
            "notes": null,
            "card": {
                "id": 156172,
                "artist": "Martina Fa\u010dkov\u00e1",
                "tcgProductId": 717909,
                "ckFoilId": 333280,
                "ckNormalId": 333191,
                "cmEd": null,
                "scgSku": "SGL-MTG-FRA-276-ENN",
                "scgFoilSku": "SGL-MTG-FRA-276-ENF",
                "cardTraderSku": "411592",
                "collectorNumber": "276",
                "multiverseid": 0,
                "mtgoFoilId": 0,
                "mtgoNormalId": 155698,
                "uid": "6529d399-677e-45a6-ac3e-12a0b10f6c37",
                "displayName": null,
                "releasedAt": "2026-10-02",
                "contentWarning": false,
                "edition": {
                    "editioncode": "fra",
                    "editionname": "Reality Fracture",
                    "editiondate": "2026-10-02",
                    "editiontype": "expansion",
                    "mtgoCode": "fra"
                },
                "flavor": "",
                "games": [],
                "options": [
                    "Normal",
                    "Foil"
                ],
                "scryfallImageHash": "1789644886",
                "oracleCard": {
                    "id": 53293,
                    "cmc": 3,
                    "colorIdentity": [
                        "White",
                        "Blue",
                        "Black",
                        "Red",
                        "Green"
                    ],
                    "colors": [
                        "Green",
                        "Blue"
                    ],
                    "edhrecRank": 10987,
                    "faces": [],
                    "layout": "normal",
                    "uid": "c92c7744-0c92-4a36-9ada-4ffca812009e",
                    "legalities": {
                        "alchemy": "legal",
                        "legacy": "legal",
                        "oldschool": "not_legal",
                        "modern": "legal",
                        "vintage": "legal",
                        "oathbreaker": "legal",
                        "1v1": "legal",
                        "historicbrawl": "legal",
                        "competitivebrawl": "legal",
                        "premodern": "not_legal",
                        "historic": "legal",
                        "commander": "legal",
                        "paupercommander": "not_legal",
                        "gladiator": "legal",
                        "explorer": null,
                        "brawl": "legal",
                        "penny": "legal",
                        "pioneer": "legal",
                        "duel": "legal",
                        "pauper": "not_legal",
                        "standard": "legal",
                        "future": "legal",
                        "predh": "not_legal",
                        "timeless": "legal",
                        "canlander": "legal",
                        "tlr": "legal"
                    },
                    "manaCost": "{1}{G}{U}",
                    "manaProduction": {
                        "W": null,
                        "U": null,
                        "B": null,
                        "R": null,
                        "G": null,
                        "C": null
                    },
                    "name": "Tam, the Possibility",
                    "power": "2",
                    "salt": 0.55,
                    "subTypes": [
                        "Wizard",
                        "Gorgon"
                    ],
                    "superTypes": [
                        "Legendary"
                    ],
                    "keywords": [
                        "Proliferate"
                    ],
                    "oTags": [
                        "5c set mechanic commander",
                        "activated ability",
                        "cost-reducer-planeswalker",
                        "cycle-fra-lorwyn-five",
                        "mana sink",
                        "repeatable proliferate",
                        "synergy-planeswalker"
                    ],
                    "inheritedTags": [
                        "cost reducer",
                        "counters matter",
                        "cycle",
                        "staple with set's mechanic"
                    ],
                    "text": "Planeswalker spells you cast cost {1} less to cast.\n{W}{U}{B}{R}{G}, {T}: Proliferate X times, where X is the number of planeswalker types among planeswalkers you control. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)",
                    "tokens": [],
                    "toughness": "4",
                    "types": [
                        "Creature"
                    ],
                    "loyalty": null,
                    "canlanderPoints": null,
                    "isPDHCommander": false,
                    "defaultCategory": "Ramp",
                    "gameChanger": false,
                    "extraTurns": false,
                    "tutor": false,
                    "massLandDenial": false,
                    "twoCardComboSingelton": false,
                    "twoCardComboIds": [],
                    "atomicCombos": [],
                    "potentialCombos": [],
                    "lang": "en"
                },
                "owned": 0,
                "pinnedStatus": 0,
                "prices": {
                    "ck": 0.49,
                    "ckfoil": 0.49,
                    "ckMinimum": 0.49,
                    "cm": 0.39,
                    "cmfoil": 0.48,
                    "cmMinimum": 0.39,
                    "mtgo": 0.01,
                    "mtgofoil": 0.0,
                    "mtgoMinimum": 0.01,
                    "tcg": 0.3,
                    "tcgfoil": 0.43,
                    "tcgMinimum": 0.3,
                    "scg": 0.49,
                    "scgfoil": 0.99,
                    "scgMinimum": 0.49,
                    "mp": 0.15,
                    "mpfoil": 0.15,
                    "mpMinimum": 0.15,
                    "tcgLand": 0.0,
                    "tcgLandFoil": 0.0,
                    "tcgLandMinimum": 0.0,
                    "cardTrader": 0.27,
                    "cardTraderFoil": 0.29,
                    "cardTraderMinimum": 0.27,
                    "cs": 0.32,
                    "csfoil": 0.42,
                    "csMinimum": 0.32
                },
                "rarity": "rare",
                "globalCategories": []
            }
        },
        {
            "id": 3713205962,
            "categories": [
                "Planeswalker"
            ],
            "companion": false,
            "flippedDefault": false,
            "label": ",#656565",
            "modifier": "Normal",
            "quantity": 1,
            "customCmc": null,
            "removedCategories": null,
            "createdAt": "2026-11-30T05:05:40.075221Z",
            "updatedAt": "2026-11-30T05:05:40.075256Z",
            "deletedAt": null,
            "notes": null,
            "card": {
                "id": 122279,
                "artist": "Chris Rahn",
                "tcgProductId": 505774,
                "ckFoilId": 0,
                "ckNormalId": 280198,
                "cmEd": "",
                "scgSku": "SGL-MTG-CMM-875-ENN",
                "scgFoilSku": null,
                "cardTraderSku": "254173",
                "collectorNumber": "875",
                "multiverseid": 625280,
                "mtgoFoilId": 0,
                "mtgoNormalId": 114091,
                "uid": "0d4fb926-fe8c-4640-ac8d-ef418b8945d5",
                "displayName": null,
                "releasedAt": "2023-08-04",
                "contentWarning": false,
                "edition": {
                    "editioncode": "cmm",
                    "editionname": "Commander Masters",
                    "editiondate": "2023-08-04",
                    "editiontype": "masters",
                    "mtgoCode": "cmm"
                },
                "flavor": "",
                "games": [],
                "options": [
                    "Normal"
                ],
                "scryfallImageHash": "1783915432",
                "oracleCard": {
                    "id": 19913,
                    "cmc": 6,
                    "colorIdentity": [
                        "Red"
                    ],
                    "colors": [
                        "Red"
                    ],
                    "edhrecRank": 3387,
                    "faces": [],
                    "layout": "normal",
                    "uid": "7b2a600b-d6c8-45ff-a7fc-06105d27111f",
                    "legalities": {
                        "alchemy": "not_legal",
                        "legacy": "legal",
                        "oldschool": "not_legal",
                        "modern": "legal",
                        "vintage": "legal",
                        "oathbreaker": "legal",
                        "1v1": "legal",
                        "historicbrawl": "legal",
                        "competitivebrawl": "legal",
                        "premodern": "not_legal",
                        "historic": "legal",
                        "commander": "legal",
                        "paupercommander": "not_legal",
                        "gladiator": "legal",
                        "explorer": null,
                        "brawl": "not_legal",
                        "penny": "not_legal",
                        "pioneer": "legal",
                        "duel": "legal",
                        "pauper": "not_legal",
                        "standard": "not_legal",
                        "future": "not_legal",
                        "predh": "not_legal",
                        "timeless": "legal",
                        "canlander": "legal",
                        "tlr": "not_legal"
                    },
                    "manaCost": "{4}{R}{R}",
                    "manaProduction": {
                        "W": null,
                        "U": null,
                        "B": null,
                        "R": null,
                        "G": null,
                        "C": null
                    },
                    "name": "Chandra, Awakened Inferno",
                    "power": "",
                    "salt": 0.65,
                    "subTypes": [
                        "Chandra"
                    ],
                    "superTypes": [
                        "Legendary"
                    ],
                    "keywords": [],
                    "oTags": [
                        "activated ability",
                        "burn creature",
                        "burn planeswalker",
                        "burn player",
                        "cycle-m20-chandra",
                        "cycle-m20-planeswalker",
                        "disintegrate",
                        "group slug",
                        "hate-counterspell",
                        "passive ability",
                        "pinger",
                        "removal-exile",
                        "repeatable crime",
                        "repeatable removal",
                        "spot removal",
                        "sweeper",
                        "triggered ability",
                        "typal-elemental"
                    ],
                    "inheritedTags": [
                        "burn",
                        "cycle",
                        "hate",
                        "removal",
                        "removal-burn",
                        "removal-creature",
                        "removal-planeswalker",
                        "typal",
                        "typal-creature",
                        "vertical-cycle"
                    ],
                    "text": "This spell can't be countered.\n+2: Each opponent gets an emblem with \"At the beginning of your upkeep, this emblem deals 1 damage to you.\"\n\u22123: Chandra deals 3 damage to each non-Elemental creature.\n\u2212X: Chandra deals X damage to target creature or planeswalker. If a permanent dealt damage this way would die this turn, exile it instead.",
                    "tokens": [
                        "19985"
                    ],
                    "toughness": "",
                    "types": [
                        "Planeswalker"
                    ],
                    "loyalty": "6",
                    "canlanderPoints": null,
                    "isPDHCommander": false,
                    "defaultCategory": "Burn",
                    "gameChanger": false,
                    "extraTurns": false,
                    "tutor": false,
                    "massLandDenial": false,
                    "twoCardComboSingelton": false,
                    "twoCardComboIds": [],
                    "atomicCombos": [],
                    "potentialCombos": [],
                    "lang": "en"
                },
                "owned": 0,
                "pinnedStatus": 0,
                "prices": {
                    "ck": 13.99,
                    "ckfoil": 0.0,
                    "ckMinimum": 13.99,
                    "cm": 6.92,
                    "cmfoil": 0.0,
                    "cmMinimum": 6.65,
                    "mtgo": 1.95,
                    "mtgofoil": 0.0,
                    "mtgoMinimum": 0.33,
                    "tcg": 9.21,
                    "tcgfoil": 0.0,
                    "tcgMinimum": 9.21,
                    "scg": 12.99,
                    "scgfoil": 0.0,
                    "scgMinimum": 12.99,
                    "mp": 8.06,
                    "mpfoil": 0.0,
                    "mpMinimum": 7.29,
                    "tcgLand": 317.0,
                    "tcgLandFoil": 0.0,
                    "tcgLandMinimum": 317.0,
                    "cardTrader": 12.85,
                    "cardTraderFoil": 0.0,
                    "cardTraderMinimum": 8.1,
                    "cs": 9.05,
                    "csfoil": 0.0,
                    "csMinimum": 9.05
                },
                "rarity": "mythic",
                "globalCategories": []
            }
        },
        {
            "id": 3713204472,
            "categories": [
                "Planeswalker"
            ],
            "companion": false,
            "flippedDefault": false,
            "label": ",#656565",
            "modifier": "Normal",
            "quantity": 1,
            "customCmc": null,
            "removedCategories": null,
            "createdAt": "2026-11-30T05:04:47.718825Z",
            "updatedAt": "2026-11-30T05:04:47.718862Z",
            "deletedAt": null,
            "notes": null,
            "card": {
                "id": 154436,
                "artist": "Alex Horley-Orlandelli",
                "tcgProductId": 709793,
                "ckFoilId": 334480,
                "ckNormalId": 334368,
                "cmEd": null,
                "scgSku": "SGL-MTG-MBC-033-ENN",
                "scgFoilSku": "SGL-MTG-MBC-033-ENF",
                "cardTraderSku": "404451",
                "collectorNumber": "33",
                "multiverseid": 0,
                "mtgoFoilId": 0,
                "mtgoNormalId": 0,
                "uid": "85f81500-1b1b-47e7-93a1-db5f6de95e87",
                "displayName": null,
                "releasedAt": "2026-10-19",
                "contentWarning": false,
                "edition": {
                    "editioncode": "mbc",
                    "editionname": "Mystery Booster Commander Edition",
                    "editiondate": "2026-10-19",
                    "editiontype": "draft_innovation",
                    "mtgoCode": null
                },
                "flavor": "",
                "games": [],
                "options": [
                    "Normal",
                    "Foil"
                ],
                "scryfallImageHash": "1792740014",
                "oracleCard": {
                    "id": 52911,
                    "cmc": 5,
                    "colorIdentity": [
                        "White",
                        "Blue",
                        "Black",
                        "Red",
                        "Green"
                    ],
                    "colors": [
                        "White",
                        "Green",
                        "Red",
                        "Black",
                        "Blue"
                    ],
                    "edhrecRank": 19565,
                    "faces": [],
                    "layout": "normal",
                    "uid": "a95d29b9-c30b-4e63-afcb-dec7ed522c5a",
                    "legalities": {
                        "alchemy": "not_legal",
                        "legacy": "not_legal",
                        "oldschool": "not_legal",
                        "modern": "not_legal",
                        "vintage": "not_legal",
                        "oathbreaker": "legal",
                        "1v1": "not_legal",
                        "historicbrawl": "not_legal",
                        "competitivebrawl": "not_legal",
                        "premodern": "not_legal",
                        "historic": "not_legal",
                        "commander": "legal",
                        "paupercommander": "not_legal",
                        "gladiator": "not_legal",
                        "explorer": null,
                        "brawl": "not_legal",
                        "penny": "not_legal",
                        "pioneer": "not_legal",
                        "duel": "legal",
                        "pauper": "not_legal",
                        "standard": "not_legal",
                        "future": "not_legal",
                        "predh": "not_legal",
                        "timeless": "not_legal",
                        "canlander": "not_legal",
                        "tlr": "not_legal"
                    },
                    "manaCost": "{W}{U}{B}{R}{G}",
                    "manaProduction": {
                        "W": 3,
                        "U": 3,
                        "B": 3,
                        "R": 3,
                        "G": 3,
                        "C": null
                    },
                    "name": "Arzakon",
                    "power": "",
                    "salt": null,
                    "subTypes": [
                        "Arzakon"
                    ],
                    "superTypes": [
                        "Legendary"
                    ],
                    "keywords": [],
                    "oTags": [
                        "activated ability",
                        "burn any",
                        "burst draw",
                        "creates oracle token",
                        "ditch hand",
                        "eponymous",
                        "eponymous planeswalker",
                        "force draw",
                        "force shuffle",
                        "refund",
                        "repeatable artifact tokens",
                        "repeatable crime",
                        "repeatable noncreature tokens",
                        "repeatable removal",
                        "restock-all",
                        "spot removal",
                        "unique planeswalker type",
                        "unprinted token",
                        "wheel-symmetrical",
                        "whirlpool"
                    ],
                    "inheritedTags": [
                        "burn",
                        "burn battle",
                        "burn creature",
                        "burn planeswalker",
                        "burn player",
                        "card advantage",
                        "card names",
                        "creates token of a card",
                        "draw",
                        "recursion",
                        "removal",
                        "removal-burn",
                        "removal-creature",
                        "removal-planeswalker",
                        "repeatable token generator",
                        "restock",
                        "symmetrical",
                        "token versions of cards",
                        "unique type line",
                        "wheel"
                    ],
                    "text": "+2: Arzakon deals 3 damage to any other target.\n\u22123: Create a Black Lotus token. (It's a {0} artifact with \"{T}, Sacrifice this token: Add three mana of any one color.\")\n\u22127: Each player shuffles their hand and graveyard into their library, then draws seven cards.\nArzakon can be your commander.",
                    "tokens": [],
                    "toughness": "",
                    "types": [
                        "Planeswalker"
                    ],
                    "loyalty": "4",
                    "canlanderPoints": null,
                    "isPDHCommander": false,
                    "defaultCategory": "Removal",
                    "gameChanger": false,
                    "extraTurns": false,
                    "tutor": false,
                    "massLandDenial": false,
                    "twoCardComboSingelton": false,
                    "twoCardComboIds": [],
                    "atomicCombos": [],
                    "potentialCombos": [],
                    "lang": "en"
                },
                "owned": 0,
                "pinnedStatus": 0,
                "prices": {
                    "ck": 39.99,
                    "ckfoil": 119.99,
                    "ckMinimum": 39.99,
                    "cm": 29.99,
                    "cmfoil": 94.95,
                    "cmMinimum": 29.99,
                    "mtgo": 0.0,
                    "mtgofoil": 0.0,
                    "mtgoMinimum": 0.0,
                    "tcg": 41.97,
                    "tcgfoil": 168.09,
                    "tcgMinimum": 41.97,
                    "scg": 49.99,
                    "scgfoil": 199.99,
                    "scgMinimum": 199.99,
                    "mp": 30.2,
                    "mpfoil": 171.9,
                    "mpMinimum": 30.2,
                    "tcgLand": 0.0,
                    "tcgLandFoil": 0.0,
                    "tcgLandMinimum": 0.0,
                    "cardTrader": 45.28,
                    "cardTraderFoil": 0.0,
                    "cardTraderMinimum": 45.28,
                    "cs": 38.33,
                    "csfoil": 154.34,
                    "csMinimum": 38.33
                },
                "rarity": "rare",
                "globalCategories": []
            }
        },
        {
            "id": 3713206183,
            "categories": [
                "Planeswalker"
            ],
            "companion": false,
            "flippedDefault": false,
            "label": ",#656565",
            "modifier": "Foil",
            "quantity": 1,
            "customCmc": null,
            "removedCategories": null,
            "createdAt": "2026-11-30T05:05:53.652160Z",
            "updatedAt": "2026-11-30T05:05:53.652184Z",
            "deletedAt": null,
            "notes": null,
            "card": {
                "id": 120280,
                "artist": "Matt Stewart",
                "tcgProductId": 496053,
                "ckFoilId": 279462,
                "ckNormalId": 0,
                "cmEd": "",
                "scgSku": null,
                "scgFoilSku": "SGL-MTG-CMM-706-ENF",
                "cardTraderSku": "246797",
                "collectorNumber": "706",
                "multiverseid": 625047,
                "mtgoFoilId": 0,
                "mtgoNormalId": 114531,
                "uid": "92870fc6-a6bc-4198-bb31-397e07e0e835",
                "displayName": null,
                "releasedAt": "2023-08-04",
                "contentWarning": false,
                "edition": {
                    "editioncode": "cmm",
                    "editionname": "Commander Masters",
                    "editiondate": "2023-08-04",
                    "editiontype": "masters",
                    "mtgoCode": "cmm"
                },
                "flavor": "",
                "games": [],
                "options": [
                    "Foil"
                ],
                "scryfallImageHash": "1783915490",
                "oracleCard": {
                    "id": 33784,
                    "cmc": 4,
                    "colorIdentity": [
                        "White",
                        "Blue",
                        "Red"
                    ],
                    "colors": [
                        "White",
                        "Red",
                        "Blue"
                    ],
                    "edhrecRank": 6029,
                    "faces": [],
                    "layout": "normal",
                    "uid": "7e5a7a1d-dcfb-4ab8-b773-f521cb4d3fa6",
                    "legalities": {
                        "alchemy": "not_legal",
                        "legacy": "legal",
                        "oldschool": "not_legal",
                        "modern": "not_legal",
                        "vintage": "legal",
                        "oathbreaker": "legal",
                        "1v1": "legal",
                        "historicbrawl": "not_legal",
                        "competitivebrawl": "not_legal",
                        "premodern": "not_legal",
                        "historic": "not_legal",
                        "commander": "legal",
                        "paupercommander": "not_legal",
                        "gladiator": "not_legal",
                        "explorer": null,
                        "brawl": "not_legal",
                        "penny": "not_legal",
                        "pioneer": "not_legal",
                        "duel": "legal",
                        "pauper": "not_legal",
                        "standard": "not_legal",
                        "future": "not_legal",
                        "predh": "not_legal",
                        "timeless": "not_legal",
                        "canlander": "legal",
                        "tlr": "not_legal"
                    },
                    "manaCost": "{1}{U}{R}{W}",
                    "manaProduction": {
                        "W": null,
                        "U": null,
                        "B": null,
                        "R": 1,
                        "G": null,
                        "C": null
                    },
                    "name": "Commodore Guff",
                    "power": "",
                    "salt": 0.5,
                    "subTypes": [
                        "Guff"
                    ],
                    "superTypes": [
                        "Legendary"
                    ],
                    "keywords": [],
                    "oTags": [
                        "activated ability",
                        "burn player",
                        "burst draw",
                        "cycle-cmm-face-commander",
                        "draw engine",
                        "group slug",
                        "passive ability",
                        "ramp",
                        "repeatable creature tokens",
                        "repeatable pure draw",
                        "restricted mana",
                        "synergy-planeswalker",
                        "triggered ability",
                        "unique planeswalker type"
                    ],
                    "inheritedTags": [
                        "burn",
                        "card advantage",
                        "cycle",
                        "draw",
                        "face-commander",
                        "pure draw",
                        "repeatable card advantage",
                        "repeatable draw",
                        "repeatable token generator",
                        "unique type line"
                    ],
                    "text": "At the beginning of your end step, put a loyalty counter on another target planeswalker you control.\n+1: Create a 1/1 red Wizard creature token with \"{T}: Add {R}. Spend this mana only to cast a planeswalker spell.\"\n\u22123: You draw X cards and Commodore Guff deals X damage to each opponent, where X is the number of planeswalkers you control.\nCommodore Guff can be your commander.",
                    "tokens": [
                        "35203"
                    ],
                    "toughness": "",
                    "types": [
                        "Planeswalker"
                    ],
                    "loyalty": "5",
                    "canlanderPoints": null,
                    "isPDHCommander": false,
                    "defaultCategory": "Ramp",
                    "gameChanger": false,
                    "extraTurns": false,
                    "tutor": false,
                    "massLandDenial": false,
                    "twoCardComboSingelton": false,
                    "twoCardComboIds": [],
                    "atomicCombos": [],
                    "potentialCombos": [],
                    "lang": "en"
                },
                "owned": 0,
                "pinnedStatus": 0,
                "prices": {
                    "ck": 0.0,
                    "ckfoil": 27.99,
                    "ckMinimum": 0.99,
                    "cm": 14.5,
                    "cmfoil": 16.83,
                    "cmMinimum": 0.48,
                    "mtgo": 0.75,
                    "mtgofoil": 0.0,
                    "mtgoMinimum": 0.75,
                    "tcg": 0.0,
                    "tcgfoil": 26.78,
                    "tcgMinimum": 0.55,
                    "scg": 0.0,
                    "scgfoil": 27.99,
                    "scgMinimum": 27.99,
                    "mp": 0.0,
                    "mpfoil": 27.35,
                    "mpMinimum": 27.35,
                    "tcgLand": 0.0,
                    "tcgLandFoil": 38.0,
                    "tcgLandMinimum": 18.0,
                    "cardTrader": 16.65,
                    "cardTraderFoil": 16.65,
                    "cardTraderMinimum": 0.33,
                    "cs": 0.0,
                    "csfoil": 25.71,
                    "csMinimum": 25.71
                },
                "rarity": "mythic",
                "globalCategories": []
            }
        },
