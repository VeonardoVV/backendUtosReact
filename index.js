import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

/* =========================
   SUPABASE
========================= */
const supabase = createClient(
  "https://nwnyargnsnfsmoiewwqk.supabase.co",
  "sb_publishable_qHMWePeCnxoRvPef3lYA2g_xp_Rg9Yz"
);

const TABLE = "productos";

/* =========================
   RUTAS
========================= */

app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

/* 🔥 LISTAR PRODUCTOS (con JOIN a categorías) */
app.get("/productos", async (req, res) => {
  const { data, error } = await supabase
    .from(TABLE)
    .select(`
      id,
      nombre,
      precio,
      stock,
      fecha,
      categorias ( nombre )
    `);

  if (error) return res.status(500).json({ error });

  // formatear respuesta para frontend
  const result = data.map(p => ({
    id: p.id,
    nombre: p.nombre,
    precio: p.precio,
    stock: p.stock,
    fecha: p.fecha,
    categoria: p.categorias?.nombre || "Sin categoría"
  }));

  res.json(result);
});

/* 🔥 OBTENER PRODUCTO POR ID */
app.get("/productos/:id", async (req, res) => {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

/* 🔥 CREAR PRODUCTO */
app.post("/productos", async (req, res) => {
  const { data, error } = await supabase
    .from(TABLE)
    .insert([req.body]);

  if (error) return res.status(500).json({ error });
  res.json(data);
});

/* 🔥 ACTUALIZAR PRODUCTO */
app.put("/productos/:id", async (req, res) => {
  const { data, error } = await supabase
    .from(TABLE)
    .update(req.body)
    .eq("id", req.params.id);

  if (error) return res.status(500).json({ error });
  res.json(data);
});

/* 🔥 ELIMINAR PRODUCTO */
app.delete("/productos/:id", async (req, res) => {
  const { data, error } = await supabase
    .from(TABLE)
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(500).json({ error });

  res.json({ message: "Producto eliminado", data });
});

/* =========================
   START
========================= */
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});