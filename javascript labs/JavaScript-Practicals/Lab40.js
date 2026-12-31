const student = {
    name: "Aarav",
    age: 20,
    city: "Mumbai",
    course: "Computer Science",
    marks: 78
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("City:", student.city);
console.log("Course:", student.course);
console.log("Marks:", student.marks);

student.marks = 85;
student.email = "aarav@example.com";
console.log("Updated student object:", student);
