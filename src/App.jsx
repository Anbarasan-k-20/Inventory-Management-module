import { useState, useEffect } from "react";
import { getCategories, saveCategories } from "./services/categoryService";
import CategoryForm from "./components/CategoryForm";
import CategoryList from "./components/CategoryList";

export default function App() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  const handleAdd = (category) => {
    const updated = [...categories, category];
    setCategories(updated);
    saveCategories(updated);
  };

  const handleUpdate = (updatedCat) => {
    const updated = categories.map((cat) =>
      cat.id === updatedCat.id ? updatedCat : cat
    );
    setCategories(updated);
    saveCategories(updated);
  };

  const handleDelete = (id) => {
    const updated = categories.filter((cat) => cat.id !== id);
    setCategories(updated);
    saveCategories(updated);
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Category Master</h2>
      <CategoryForm categories={categories} onAdd={handleAdd} />
      <CategoryList
        categories={categories}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </div>
  );
}
