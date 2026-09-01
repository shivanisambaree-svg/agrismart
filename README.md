# AgriSmart Pro Dashboard

An AI-powered farming dashboard designed for farmers in Karnataka. It brings together local weather, crop recommendations, pest analysis, irrigation guidance, and farm record keeping in one responsive web app.

## Features

- Live weather and seven-day forecast powered by WeatherAPI
- AI crop suggestions based on the selected location
- Image-based pest and disease analysis
- AI irrigation recommendations for a crop and soil type
- Built-in agricultural assistant chat
- Farm journal and irrigation records saved in the browser
- Responsive layout for desktop and mobile

## Tech stack

- React 19 and TypeScript
- Vite and Express
- Tailwind CSS
- WeatherAPI.com

## Prerequisites

- Node.js 18 or later
- A WeatherAPI key for live weather data

## Getting started

1. Clone the repository and open the project folder.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from the provided example:

   ```bash
   copy .env.example .env
   ```

4. Add your WeatherAPI key to `.env`:

   ```env
   WEATHER_API_KEY="your_weatherapi_key"
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Express server with Vite development middleware. |
| `npm run build` | Creates a production build in `dist/`. |
| `npm run preview` | Serves the Vite production build for previewing. |
| `npm run lint` | Runs TypeScript type checking without writing output files. |

## Environment variables

| Variable | Purpose |
| --- | --- |
| `WEATHER_API_KEY` | Enables the live weather endpoint at `/api/weather`. |
| `APP_URL` | Optional hosted application URL. |

Never commit your `.env` file or API keys. The included `.env.example` is safe to commit.

## Data storage

Farm records and journal entries are stored in your browser's local storage. Clearing browser site data will remove them.

## Project structure

```text
src/          React application and styles
server.ts     Express server and weather API route
.env.example  Environment variable template
```
