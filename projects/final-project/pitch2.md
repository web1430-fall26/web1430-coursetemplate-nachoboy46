# Pitch Redo
I found that the arkitdekt api really just does not work. Requests from a browser are just awful to get through, and AWS is really complicated. Without the Archidekt API, this is basically just a redo of project two, and that's just cheap. Instead I will be using the Open-Meteo API. I apologize for this last minute change, Archidekt is really not great to work with.

## Description
I will be building a weather app for people to plan there shedules. People will be able to see what weather will be in the upcoming days in specific locations, and save common locations they need to access often.

## Problem
Weather is inherently unpredictable, and it makes things hard to plan around. If someone wants to go on a vacation and it ends up raining the whole time, that would really suck. That's why I'm making this app, to help people know the weather so that they can plan their schedules around it.

## Features: 
1. View weather in specific areas
2. Save common locations so that you can easily access them
3. View future forecasts for upcoming dates

## API source
For this project I will be using the Open-Meteo API. This API includes weather data for developers and is great for building apps off of.

## Tech Stack Decisions
I will be using Vue for this project, as it scales better for larger designs, and I've somewhat gotten the hang of it.

## Sketch
Included the in the weather app images folder in this same folder.

## Data starter

The request: https://api.open-meteo.com/v1/forecast?latitude=41.0602&longitude=-111.9711&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&temperature_unit=fahrenheit&timezone=auto&forecast_days=7

The result:
{
    "latitude": 41.06571,
    "longitude": -111.97226,
    "generationtime_ms": 0.9588003158569336,
    "utc_offset_seconds": -25200,
    "timezone": "America/Denver",
    "timezone_abbreviation": "GMT-7",
    "elevation": 1327,
    "daily_units": {
        "time": "iso8601",
        "temperature_2m_max": "°F",
        "temperature_2m_min": "°F",
        "precipitation_probability_max": "%",
        "weather_code": "wmo code"
    },
    "daily": {
        "time": [
            "2026-12-10",
            "2026-12-11",
            "2026-12-12",
            "2026-12-13",
            "2026-12-14",
            "2026-12-15",
            "2026-12-16"
        ],
        "temperature_2m_max": [
            47.4,
            38.6,
            29.6,
            29.5,
            35.8,
            37.2,
            38.5
        ],
        "temperature_2m_min": [
            33.8,
            27.5,
            11.1,
            11.1,
            26.6,
            26.6,
            24.1
        ],
        "precipitation_probability_max": [
            1,
            57,
            38,
            15,
            30,
            14,
            0
        ],
        "weather_code": [
            2,
            73,
            51,
            71,
            73,
            45,
            45
        ]
    }
}

normalized data example:

[
    {date:"2026-12-10", high:47.4, low:33.8, precipitationChance:1},
    {date:"2026-12-11", high:38.6, low:27.5, precipitationChance:57},
    {date:"2026-12-12", high:29.6, low:11.1, precipitationChance:38},
    {date:"2026-12-13", high:29.5, low:11.1, precipitationChance:15},
    {date:"2026-12-14", high:35.8, low:26.6, precipitationChance:30},
    {date:"2026-12-15", high:37.2, low:26.6, precipitationChance:14},
    {date:"2026-12-16", high:38.5, low:24.1, precipitationChance:0}
]

## API viability:
Open Meteo fully supports CORS
Open Meteo allows 10000 requests per day for non-commercial purposes
Open Meteo does require me to cite it under "Creative Commons Attribution 4.0", but they're okay with me using it
Open Meteo's data is formatted well and reliable, however the weather is a very wild thing, and so it can't always be fully accurate.

