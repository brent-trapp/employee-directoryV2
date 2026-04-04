const employees = [
  { id: 1, name: "Carolynn McGinlay" },
  { id: 2, name: "Lodovico Filon" },
  { id: 3, name: "Jefferey Wahlberg" },
  { id: 4, name: "Kayley Tures" },
  { id: 5, name: "Rickard Carver" },
  { id: 6, name: "Michael Stryde" },
  { id: 7, name: "Averell Santino" },
  { id: 8, name: "Constantina Connue" },
  { id: 9, name: "Verile Bondesen" },
  { id: 10, name: "Gwen Grollmann" },
];

export function getEmployeeById(id) {
  return employees.find((e) => e.id === id);
}

export function getRandomEmployee() {
  const randomEmployee =
    employees[Math.floor(Math.random() * employees.length)];
  return randomEmployee;
}

export function addEmployee(name) {
  const newEmployee = { id: employees.length + 1, name };
  employees.push(employee);
  return newEmployee;
}

export default employees;
