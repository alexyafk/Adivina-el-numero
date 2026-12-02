import express from "express";
import cors from "cors";
import partidasRouter from "./Service/PartidaService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("El juego esta natalaleando");
});

app.use("/partidas", partidasRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "No es valido" });
    }
    res.status(500).json({ error: "Error el serv no esta natalaleando" });
});

export default app;
