import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {addEmployee, getEmployeeById, updateEmployee } from '../services/EmployeeService';

const AddEmployeeComponent: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getEmployeeById(id)
        .then((response) => {
          setFirstName(response.firstName);
          setLastName(response.lastName);
          setEmail(response.email);
        })
        .catch((error) => {
          console.error('Failed to fetch employee:', error);
        });
    }
  }, [id]);

  const handleFirstName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFirstName(event.target.value);
  };

  const handleLastName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLastName(event.target.value);
  };

  const handleEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!firstName || !lastName || !email) {
      setErrorMessage('All fields are required!');
      return;
    }

    const employee = { firstName, lastName, email };

    try {
      if (id) {
        await updateEmployee(id, employee);
      } else {
        await addEmployee(employee);
      }

      navigate('/');
    } catch (error) {
      console.error('Failed to save employee:', error);
    }
  };

  return (
    <div className="container mt-3">
      <h3 className="text-primary">
        {id ? 'Update Employee' : 'Add Employee'}
      </h3>

      {errorMessage && (
        <div className="alert alert-danger">{errorMessage}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">First Name:</label>
          <input
            type="text"
            className="form-control"
            value={firstName}
            onChange={handleFirstName}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Last Name:</label>
          <input
            type="text"
            className="form-control"
            value={lastName}
            onChange={handleLastName}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email:</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={handleEmail}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {id ? 'Update Employee' : 'Add Employee'}
        </button>
      </form>
    </div>
  );
};

export default AddEmployeeComponent;