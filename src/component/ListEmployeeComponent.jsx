import React, { useEffect, useState } from "react";
import { deleteEmployee, listEmployees } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
  const [employeeData, setEmployeeData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllEmployees();
  }, []);

  const getAllEmployees = () => {
    listEmployees()
      .then((response) => {
        setEmployeeData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addNewEmployee = () => {
    navigate("/add-employee");
  };

  const handleUpdate = (id) => {
    navigate(`/edit-employee/${id}`);
  };

  const handleDelete = (id) => {
    deleteEmployee(id)
      .then((response) => {
        alert(response.data);
        getAllEmployees();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="container">
      <br />
      <br />
      <h2 className="text-center">List of employees</h2>
      <button className="btn btn-primary mb-2" onClick={addNewEmployee}>
        Add Employee
      </button>
      <table className="table table-striped table-bordered text-center">
        <thead>
          <tr>
            <th>Employee id</th>
            <th>Employee first name</th>
            <th>Employee last name</th>
            <th>Employee email id</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employeeData.map((item, index) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.firstName}</td>
              <td>{item.lastName}</td>
              <td>{item.email}</td>
              <td>
                <button
                  className="btn btn-info me-3"
                  onClick={() => handleUpdate(item.id)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployeeComponent;
