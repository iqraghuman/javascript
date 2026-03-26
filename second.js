 //const arr1 = [1, 2, 3];

 //const arr2 = [...arr1]


 //console.log(`my first array ${arr1}`);
 //console.log(`my copy array ${arr2}`);

 //arr2.push(4);

 //console.log(`my first array ${arr1}`);
 //console.log(`my copy array ${arr2}`);


 //const arr1 = [1, 2, 3];

 //arr1.push(4);

 //console.log(`my first array ${arr1}`);


 let student = {
     name: "iqra",
     age: 24,
     department: "BS Information Technology",
     isActive: true,
     greet: function () {
         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    },
     hobbies: ["coding", "gaming"],
    address: {
        street: "123 Main St",
        city: "Kamoki",
         country: "Pakistan"
     }
 };

 console.log(student["name"]);

 console.log(student.hobbies[0]);


 for (let key in student) {
    console.log(`${key}: ${student[key]}`);
 }

// spread operator in objects

 let student2 = { ...student };

 console.log(student.greet());
