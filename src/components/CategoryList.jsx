import { Card } from "react-bootstrap";
import { buildTree } from "../utils/treeUtils";
import CategoryItem from "./CategoryItem";

export default function CategoryList({ categories, onUpdate, onDelete }) {
  const tree = buildTree(categories);

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h5 className="mb-3">Category Tree</h5>
        {tree.length === 0 ? (
          <p className="text-muted">No categories added yet.</p>
        ) : (
          <ul className="list-group list-group-flush">
            {tree.map((cat) => (
              <CategoryItem
                key={cat.id}
                category={cat}
                onUpdate={onUpdate}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </Card.Body>
    </Card>
  );
}
