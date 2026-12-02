import "dotenv/config";
import app from "./App.js";

const PUERTO = process.env.PORT || 3000;

app.listen(PUERTO, () => {
    console.log(`Servidor Natalaleando en http://localhost:${PUERTO}`);
});
