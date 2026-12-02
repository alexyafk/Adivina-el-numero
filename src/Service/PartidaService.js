import { Router } from "express";

const partidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Ntalan",
        numeroSecreto: 7,
        intentos: 0,
        estado: "En natalaleada",
        ganado: false
    },
    {
        id: 2,
        jugador: "Aquino",
        numeroSecreto: 3,
        intentos: 2,
        estado: "fin de la natalaleada",
        ganado: true
    }
];

let ultimoId = Math.max(...partidas.map((p) => p.id));
const generarId = () => ++ultimoId;

const numeroAleatorio = () => Math.floor(Math.random() * 10) + 1;

const esTextoValido = (valor) => typeof valor === "string" && valor.trim().length > 0;

const leerId = (texto) => (/^\d+$/.test(texto) && Number(texto) > 0 ? Number(texto) : null);

const buscarPartida = (req, res, next) => {
    const id = leerId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "El id debe ser un entero positivo :///" });
    }
    const partida = partidas.find((p) => p.id === id);
    if (!partida) {
        return res.status(404).json({ error: `No existe una partida con id ${id}` });
    }
    req.partida = partida;
    next();
};

partidasRouter.post("/", (req, res) => {
    const { jugador } = req.body ?? {};

    if (!esTextoValido(jugador)) {
        return res.status(400).json({ error: "El jugador es requerido y debe ser texto" });
    }

    const nueva = {
        id: generarId(),
        jugador: jugador.trim(),
        numeroSecreto: numeroAleatorio(),
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };
    partidas.push(nueva);
    res.status(201).json(nueva);
});

partidasRouter.get("/", (req, res) => {
    res.status(200).json(partidas);
});

partidasRouter.post("/:id/adivinar", buscarPartida, (req, res) => {
    const partida = req.partida;
    const { numero } = req.body ?? {};

    if (partida.estado === "fin") {
        return res.status(400).json({ error: "La partida ya esta finalizada en natalandia" });
    }
    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ error: "El numero debe ser un entero entre 1 y 10" });
    }

    partida.intentos++;

    let mensaje;
    if (numero < partida.numeroSecreto) {
        mensaje = "El número secreto es mayor";
    } else if (numero > partida.numeroSecreto) {
        mensaje = "El número secreto es menor";
    } else {
        partida.estado = "FINALIZADA";
        partida.ganado = true;
        mensaje = "bieeen vamos a natalalear";
    }

    res.status(200).json({
        mensaje,
        intentos: partida.intentos,
        estado: partida.estado,
        ganado: partida.ganado
    });
});

export default partidasRouter;
