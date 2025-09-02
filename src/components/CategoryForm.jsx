import { useState } from "react";
import { Form, Button } from "react-bootstrap";

export default function CategoryForm({ categories, onAdd }) {
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      id: Date.now(),
      name,
      parentId: parentId || null,
    });
    setName("");
    setParentId("");
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    if (/^[A-Za-z\s]*$/.test(value)) {
      setName(value);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4 border p-3 rounded">
      <Form.Group className="mb-2">
        <Form.Label>Category Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter category name"
          value={name}
          onChange={handleNameChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Parent Category</Form.Label>
        <Form.Select
          value={parentId}
          onChange={(e) => setParentId(e.target.value)}
        >
          <option value="">None</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="primary" className="w-100">
        Add Category
      </Button>
    </Form>
  );
}
