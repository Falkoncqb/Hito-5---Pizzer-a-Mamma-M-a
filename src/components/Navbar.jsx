import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const total = 25000; // Valor fijo inicial [cite: 47]
  const token = false; // Simulación de sesión [cite: 48]

  // Función para formatear el número con separador de miles [cite: 66, 67]
  const formatCurrency = (value) => value.toLocaleString('es-CL');

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark text-white px-4">
      <Link className="navbar-brand" to="/">Pizzería Mamma Mia!</Link>
      <div className="navbar-nav me-auto">
        <Link className="btn btn-sm btn-outline-light border-1 mx-1" to="/">🍕 Home</Link>
        <Link className="btn btn-sm btn-outline-light border-1 mx-1" to="/register">🔐 Register</Link>
        <Link className="btn btn-sm btn-outline-light border-1 mx-1" to="/login">🔐 Login</Link>
        {token && (
          <>
            <Link className="btn btn-sm btn-outline-light border-1 mx-1" to="/profile">🔓 Profile</Link>
            <button className="btn btn-sm btn-outline-light border-1 mx-1">🔒 Logout</button>
          </>
        )}
      </div>
      <div className="ms-auto">
        <Link className="btn btn-outline-info text-info border-1" to="/cart">
          🛒 Total: ${formatCurrency(total)}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;