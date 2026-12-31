const employees = [
    { name: "Amit", age: 25, department: "IT", salary: 35000 },
    { name: "Priya", age: 28, department: "HR", salary: 42000 },
    { name: "Rahul", age: 30, department: "Finance", salary: 50000 }
];

let totalSalary = 0;
let highestPaidEmployee = employees[0];

for (let i = 0; i < employees.length; i++) {
    const employee = employees[i];

    console.log("Employee:", employee.name);
    console.log("Age:", employee.age);
    console.log("Department:", employee.department);
    console.log("Salary:", employee.salary);

    totalSalary += employee.salary;
    if (employee.salary > highestPaidEmployee.salary) {
        highestPaidEmployee = employee;
    }
}

console.log("Total salary:", totalSalary);
console.log("Highest-paid employee:", highestPaidEmployee.name);
console.log("Highest salary:", highestPaidEmployee.salary);
