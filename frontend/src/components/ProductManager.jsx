import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

const API_URL = "http://localhost:3001/products";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", description: "" });
  const [editForm, setEditForm] = useState({ name: "", price: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [open, setOpen] = useState(false);

  const fetchProducts = async () => {
    const response = await fetch(API_URL + "/GetProducts");
    const data = await response.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Ajouter
  const handleAdd = async (e) => {
    e.preventDefault();
    await fetch(API_URL + "/AddProduct", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", price: "", description: "" });
    fetchProducts();
  };

  // Ouvrir modal
  const handleEditClick = (product) => {
    setEditingId(product._id);
    setEditForm(product);
    setOpen(true);
  };

  // Modifier
  const handleUpdate = async () => {
    await fetch(`${API_URL}/Product/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm),
    });
    setOpen(false);
    fetchProducts();
  };

  // Supprimer
  const handleDelete = async (id) => {
    await fetch(`${API_URL}/Product/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  return (
    
    <Container maxWidth="md">
      <Typography variant="h4" sx={{ mt: 4, mb: 3 }}>
        Gestion des Produits
      </Typography>

      {/* Formulaire Ajout */}
      <Box component="form" onSubmit={handleAdd} sx={{ mb: 4 }}>
        <TextField
          label="Nom"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Prix"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          fullWidth
          margin="normal"
        />
        <Button variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>
          Ajouter
        </Button>
      </Box>

      {/* Tableau Produits */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Nom</b></TableCell>
              <TableCell><b>Prix</b></TableCell>
              <TableCell><b>Description</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product._id}>
                <TableCell>{product.name}</TableCell>
                <TableCell>${product.price}</TableCell>
                <TableCell>{product.description}</TableCell>
                <TableCell>
                  <Button
                    startIcon={<Edit />}
                    onClick={() => handleEditClick(product)}
                    color="warning"
                  >
                    Modifier
                  </Button>
                  <Button
                    startIcon={<Delete />}
                    onClick={() => handleDelete(product._id)}
                    color="error"
                  >
                    Supprimer
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal Modifier */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Modifier Produit</DialogTitle>
        <DialogContent>
          <TextField
            label="Nom"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Prix"
            type="number"
            value={editForm.price}
            onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Description"
            value={editForm.description}
            onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
            fullWidth
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button variant="contained" onClick={handleUpdate}>
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ProductManager;
