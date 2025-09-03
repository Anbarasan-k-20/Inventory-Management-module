import { Form, Button, Badge, Card } from "react-bootstrap";

export default function App() {
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Category Master</h2>

      {/* Category Form */}
      <Form className="mb-4 border p-3 rounded">
        {/* Category Name */}
        <Form.Group className="mb-2">
          <Form.Label>Category Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter category name"
            required
          />
        </Form.Group>

        {/* Parent Category */}
        <Form.Group className="mb-3">
          <Form.Label>Parent Category</Form.Label>
          <Form.Select>
            <option value="">None</option>
            <option value="1">Soap</option>
            <option value="2">Shampoo</option>
            <option value="3">Groceries</option>
          </Form.Select>
        </Form.Group>

        {/* Status Toggle */}
        <Form.Group className="mb-3 d-flex align-items-center">
          <Form.Label className="me-3 mb-0">Status</Form.Label>
          <Form.Check
            type="switch"
            id="status-switch"
            label="Active"
            defaultChecked
          />
        </Form.Group>

        <Button type="submit" variant="primary" className="w-100">
          Add Category
        </Button>
      </Form>

      {/* Category List */}
      <Card className="shadow-sm">
        <Card.Body>
          <h5 className="mb-3">Category Tree</h5>
          <ul className="list-group list-group-flush"></ul>
        </Card.Body>
      </Card>
    </div>
  );
}
