import { useState } from "react";
import { Button, Form, Badge } from "react-bootstrap";

export default function CategoryItem({ category, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(category.name);

  const handleSave = () => {
    if (!newName.trim()) return;
    onUpdate({ ...category, name: newName });
    setIsEditing(false);
  };

  return (
    <li className="list-group-item bg-light rounded-2 mb-2 shadow-sm">
      <div className="d-flex justify-content-between align-items-center">
        {isEditing ? (
          <Form.Control
            size="sm"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="me-2"
          />
        ) : (
          <span>
            <Badge bg="secondary" className="me-2">
              {category.id}
            </Badge>
            {category.name}
          </span>
        )}

        <div>
          {isEditing ? (
            <Button
              variant="success"
              size="sm"
              onClick={handleSave}
              className="me-2"
            >
              ✅ Save
            </Button>
          ) : (
            <Button
              variant="outline-warning"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="me-2"
            >
              ✏️ Edit
            </Button>
          )}
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => onDelete(category.id)}
          >
            🗑 Delete
          </Button>
        </div>
      </div>

      {category.children?.length > 0 && (
        <ul className="list-group mt-2 ms-3">
          {category.children.map((child) => (
            <CategoryItem
              key={child.id}
              category={child}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
