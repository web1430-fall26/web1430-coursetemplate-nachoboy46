#	Rationale

## Who it's for
This tool is for people who like to go outside and plan activites. It's always a bummer when you have something planned and find out it's going to rain, so with this app you can look up where you're going, see that there's a 98% chance and of, and go "Ope, maybe I should do something else today."

## One technical decision
One decision I made was to put a loader inside of every location card and have that information appear after the card was rendered, that way if a person wanted to see their saved locations while offline they still could, even if they couldn't see that weather that day.

## Code organization
My code is organized by what it does, with all the api stuff in one section, all the state stuff in another, all the card stuff in one section, and stuff like that. One thing I don't like about my organization is in the template in App.vue, the cards for locationWeather get are all in the location weather component, but the location cards for the search querey are all in App.vue, not their own special little component like locationWeather. It works, but it's just kind of gross and I don't like it, but it just so built in there it'd be awful to try and move it. I tried having AI do it, but it made so many changes I couldn't even tell what was going on, so I just put it back and dealt with the ugly. Everything is pretty uniform though, I like how it's organized.

