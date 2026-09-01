import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Weather
  app.get("/api/weather", async (req, res) => {
    const { location } = req.query;
    // Use the key provided by the user as the primary fallback
    const apiKey = process.env.WEATHER_API_KEY || "922f4cbd99954cc0b05105807260404";
    
    if (!location) {
      return res.status(400).json({ error: "Location is required" });
    }

    console.log(`Weather request for: ${location} using key: ${apiKey.substring(0, 5)}...`);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=7&aqi=no&alerts=yes`
      );
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Weather API error response:", errorData);
        return res.status(response.status).json({ 
          error: `Weather API error: ${errorData.error?.message || response.statusText}` 
        });
      }

      const data = await response.json();
      
      if (!data.current || !data.forecast) {
        throw new Error("Invalid data structure from Weather API");
      }

      // Transform to match our app's expected format
      const transformed = {
        temp: Math.round(data.current.temp_c ?? 0),
        desc: data.current.condition?.text || "Unknown",
        low: Math.round(data.forecast.forecastday?.[0]?.day?.mintemp_c ?? 0),
        high: Math.round(data.forecast.forecastday?.[0]?.day?.maxtemp_c ?? 0),
        feels: Math.round(data.current.feelslike_c ?? 0),
        humidity: data.current.humidity ?? 0,
        wind: Math.round(data.current.wind_kph ?? 0),
        rain: data.current.precip_mm ?? 0,
        uv: data.current.uv ?? 0,
        location: data.location ? `${data.location.name}, ${data.location.region}` : "Unknown Location",
        alert: data.alerts?.alert?.[0]?.headline || "No active alerts for this region.",
        forecast: (data.forecast.forecastday || []).map((f: any) => ({
          day: new Date(f.date).toLocaleDateString('en-US', { weekday: 'short' }),
          temp: Math.round(f.day?.avgtemp_c ?? 0),
          desc: f.day?.condition?.text || "Unknown"
        }))
      };

      res.json(transformed);
    } catch (error) {
      console.error("Weather fetch error:", error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
