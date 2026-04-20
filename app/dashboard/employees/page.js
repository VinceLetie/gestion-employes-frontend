"use client";

import { useCallback, useEffect, useState } from "react";
import Menu from "../../components/Menu";
import EmployeesTable from "../../components/EmployeeTable";
import EditEmployeeModal from "../../components/EditEmployeeModal";
import API from "../../lib/api";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [editLoading, setEditLoading] = useState(false);

  const reloadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setEmployees([]);
        setError("Token introuvable. Connecte-toi d'abord.");
        return;
      }

      const response = await API.get("/api/employees", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEmployees(response.data.data || []);
    } catch (err) {
      setEmployees([]);
      setError(
        err?.response?.data?.message || "Impossible de charger les employés.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reloadEmployees();
  }, [reloadEmployees]);

  const handleReload = async () => {
    setMessage("");
    await reloadEmployees();
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setIsEditOpen(true);
  };

  const handleCloseEdit = () => {
    setIsEditOpen(false);
    setSelectedEmployee(null);
  };

  const handleUpdate = async (updatedEmployee) => {
    try {
      setEditLoading(true);
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Token introuvable. Connecte-toi d'abord.");
        return;
      }

      await API.put(
        `/api/employees/${updatedEmployee.numEmp}`,
        {
          nom: updatedEmployee.nom,
          salaire: updatedEmployee.salaire,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setMessage("Employee modifié avec succès !");
      handleCloseEdit();
      await reloadEmployees();
    } catch (err) {
      setError(
        err?.response?.data?.message || "Erreur lors de la modification.",
      );
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (employee) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Token introuvable. Connecte-toi d'abord.");
        return;
      }

      setError("");
      setMessage("");

      await API.delete(`/api/employees/${employee.numEmp}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("Employee supprimé avec succès !");
      await reloadEmployees();
    } catch (err) {
      setError(
        err?.response?.data?.message || "Erreur lors de la suppression.",
      );
    }
  };

  return (
    <>
      <Menu />
      <h1 className="texte-employee">VOICI LA LISTES COMPLETS DES EMPLOYEES</h1>
      <EmployeesTable
        employees={employees}
        loading={loading}
        error={error}
        message={message}
        onReload={handleReload}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <EditEmployeeModal
        isOpen={isEditOpen}
        employee={selectedEmployee}
        onClose={handleCloseEdit}
        onSubmit={handleUpdate}
        loading={editLoading}
      />
    </>
  );
}
