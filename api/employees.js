import express from "express";
const employeeRouter = express.Router();
import {
  getEmployeeById,
  getRandomEmployee,
  addEmployee,
  employees,
} from "#db/employees";

employeeRouter.get("/", (req, res) => {
  res.send(employees);
});

employeeRouter.get("/random", (req, res) => {
  const randomEmployee = getRandomEmployee();
  res.json(randomEmployee);
});

employeeRouter.get("/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployeeById(+id);
  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.send(employee);
});

employeeRouter.post("/", (req, res) => {
  if (!req.body) {
    res.status(400).json({ message: "Request body is missing" });
  }
  const { name } = req.body;
  if (!name) {
    res.status(400).json({ message: "Name was not found" });
  }
  const newEmployee = addEmployee(name);
  res.status(201).json(newEmployee);
});

export { employeeRouter };
