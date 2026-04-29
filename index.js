import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

import { supabase } from "./conexion.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

/* =========================
   HOME
========================= */
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

/* =========================
   🔥 CATEGORÍAS
========================= */
app.get("/categorias", async (req, res) => {
  const { data, error } = await supabase
    .from("categoriasutos")
    .select("*")
    .order("id", { ascending: true });

  if (error) return res.status(500).json({ error });

  res.json(data);
});

/* =========================
   🔥 PROVEEDORES
========================= */
app.get("/proveedores", async (req, res) => {
  const { data, error } = await supabase
    .from("proveedoresutos")
    .select("*")
    .order("id", { ascending: true });

  if (error) return res.status(500).json({ error });

  res.json(data);
});

/* =========================
   🔥 CLIENTES
========================= */
app.get("/clientes", async (req, res) => {
  const { data, error } = await supabase
    .from("clientesutos")
    .select("*")
    .order("id", { ascending: true });

  if (error) return res.status(500).json({ error });

  res.json(data);
});

/* =========================
   🔥 PRODUCTOS (JOIN)
========================= */
app.get("/productos", async (req, res) => {
  const { data, error } = await supabase
    .from("productosutos")
    .select(`
      id,
      descripcion,
      precio,
      stock,
      id_categoria,
      id_proveedor,
      categoriasutos:id_categoria ( descripcion ),
      proveedoresutos:id_proveedor ( razonsocial )
    `);

  if (error) return res.status(500).json({ error });

  const result = data.map(p => ({
    id: p.id,
    descripcion: p.descripcion,
    precio: p.precio,
    stock: p.stock,
    categoria: p.categoriasutos?.descripcion || "Sin categoría",
    proveedor: p.proveedoresutos?.razonsocial || "Sin proveedor"
  }));

  res.json(result);
});

/* =========================
   PRODUCTO POR ID
========================= */
app.get("/productos/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("productosutos")
    .select(`
      id,
      descripcion,
      precio,
      stock,
      id_categoria,
      id_proveedor,
      categoriasutos:id_categoria ( descripcion ),
      proveedoresutos:id_proveedor ( razonsocial )
    `)
    .eq("id", req.params.id)
    .single();

  if (error) return res.status(500).json({ error });

  res.json({
    id: data.id,
    descripcion: data.descripcion,
    precio: data.precio,
    stock: data.stock,
    id_categoria: data.id_categoria,
    id_proveedor: data.id_proveedor,
    categoria: data.categoriasutos?.descripcion || "",
    proveedor: data.proveedoresutos?.razonsocial || ""
  });
});

/* =========================
   CREAR PRODUCTO
========================= */
app.post("/productos", async (req, res) => {
  const { data, error } = await supabase
    .from("productosutos")
    .insert([req.body])
    .select();

  if (error) return res.status(500).json({ error });

  res.json(data);
});

/* =========================
   ACTUALIZAR PRODUCTO
========================= */
app.put("/productos/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("productosutos")
    .update(req.body)
    .eq("id", req.params.id)
    .select();

  if (error) return res.status(500).json({ error });

  res.json(data);
});

/* =========================
   ELIMINAR PRODUCTO
========================= */
app.delete("/productos/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("productosutos")
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(500).json({ error });

  res.json({
    message: "Producto eliminado",
    data
  });
});

/* =========================
   🔥 CATEGORÍAS - CRUD COMPLETO
========================= */
app.get("/categorias", async (req, res) => {
  const { data, error } = await supabase
    .from("categoriasutos")
    .select("*")
    .order("id", { ascending: true });

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.get("/categorias/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("categoriasutos")
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post("/categorias", async (req, res) => {
  const { data, error } = await supabase
    .from("categoriasutos")
    .insert([req.body])
    .select();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.put("/categorias/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("categoriasutos")
    .update(req.body)
    .eq("id", req.params.id)
    .select();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.delete("/categorias/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("categoriasutos")
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(500).json({ error });
  res.json({ message: "Categoría eliminada", data });
});


/* =========================
   🔥 PROVEEDORES - CRUD COMPLETO
========================= */
app.get("/proveedores", async (req, res) => {
  const { data, error } = await supabase
    .from("proveedoresutos")
    .select("*")
    .order("id", { ascending: true });

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.get("/proveedores/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("proveedoresutos")
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post("/proveedores", async (req, res) => {
  const { data, error } = await supabase
    .from("proveedoresutos")
    .insert([req.body])
    .select();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.put("/proveedores/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("proveedoresutos")
    .update(req.body)
    .eq("id", req.params.id)
    .select();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.delete("/proveedores/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("proveedoresutos")
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(500).json({ error });
  res.json({ message: "Proveedor eliminado", data });
});


/* =========================
   🔥 CLIENTES - CRUD COMPLETO
========================= */
app.get("/clientes", async (req, res) => {
  const { data, error } = await supabase
    .from("clientesutos")
    .select("*")
    .order("id", { ascending: true });

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.get("/clientes/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("clientesutos")
    .select("*")
    .eq("id", req.params.id)
    .single();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post("/clientes", async (req, res) => {
  const { data, error } = await supabase
    .from("clientesutos")
    .insert([req.body])
    .select();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.put("/clientes/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("clientesutos")
    .update(req.body)
    .eq("id", req.params.id)
    .select();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.delete("/clientes/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("clientesutos")
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(500).json({ error });
  res.json({ message: "Cliente eliminado", data });
});

/* =========================
   START
========================= */
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});