import { useState, useEffect } from "react";
import { Row, Col, Container, Table, Button } from "react-bootstrap";
import "./Dashboard.css";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/employees");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    };

    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?"))
      return;
    try {
      const res = await fetch(`http://localhost:8080/api/employees/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
      setEmployees((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Delete error", err);
      alert("Failed to delete employee. Check console for details.");
    }
  };

  const startEdit = (employee) => {
    setEditingId(employee.id);
    setEditData({
      name: employee.name || "",
      email: employee.email || "",
      phone: employee.phone || "",
      department: employee.department || "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((s) => ({ ...s, [name]: value }));
  };

  const saveEdit = async (id) => {
    setIsSaving(true);
    try {
      const res = await fetch(`http://localhost:8080/api/employees/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      if (!res.ok) throw new Error(`Update failed: ${res.status}`);
      const updated = await res.json();
      setEmployees((prev) => prev.map((e) => (e.id === id ? updated : e)));
      setEditingId(null);
      setEditData({});
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Update error", err);
      alert("Failed to update employee. Check console for details.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
      <div className="dashboard-page">
        <div className="dashboard-card">
          <div className="dashboard-card-inner">
            <Container>
              <Row>
                <Col>
                  <h1 className="dashboard-title">Employees</h1>
                  <Table striped bordered hover responsive className="mt-4">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Department</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((employee) => (
                        <tr
                          key={employee.id}
                          className={editingId === employee.id ? "editing" : ""}
                        >
                          {editingId === employee.id ? (
                            <>
                              <td>
                                <div className="row-cell">
                                  <input
                                    name="name"
                                    value={editData.name}
                                    onChange={handleEditChange}
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="row-cell">
                                  <input
                                    name="email"
                                    value={editData.email}
                                    onChange={handleEditChange}
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="row-cell">
                                  <input
                                    name="phone"
                                    value={editData.phone}
                                    onChange={handleEditChange}
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="row-cell">
                                  <input
                                    name="department"
                                    value={editData.department}
                                    onChange={handleEditChange}
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="row-cell">
                                  <Button
                                    className="btn-action btn-save"
                                    size="sm"
                                    onClick={() => saveEdit(employee.id)}
                                    disabled={isSaving}
                                  >
                                    Save
                                  </Button>{" "}
                                  <Button
                                    className="btn-action"
                                    variant="secondary"
                                    size="sm"
                                    onClick={cancelEdit}
                                    disabled={isSaving}
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </td>
                            </>
                          ) : (
                            <>
                              <td>
                                <div className="row-cell">{employee.name}</div>
                              </td>
                              <td>
                                <div className="row-cell">{employee.email}</div>
                              </td>
                              <td>
                                <div className="row-cell">{employee.phone}</div>
                              </td>
                              <td>
                                <div className="row-cell">
                                  {employee.department}
                                </div>
                              </td>
                              <td>
                                <div className="row-cell">
                                  <Button
                                    className="btn-action btn-update"
                                    size="sm"
                                    onClick={() => startEdit(employee)}
                                  >
                                    Update
                                  </Button>{" "}
                                  <Button
                                    className="btn-action btn-delete"
                                    size="sm"
                                    onClick={() => handleDelete(employee.id)}
                                  >
                                    Delete
                                  </Button>
                                </div>
                              </td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
