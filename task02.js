               // Create an object with dynamic keys for multiple years using a loop.
//let data = {};

//for (let year = 2020; year <= 2023; year++) {
   // data[year] = `Data for ${year}`;
//}

//console.log(data);

             // Predict the output of nested destructuring with default values.
             //const person = {
  //name: "iqra",
  //address: {
    //city: "Kamoki"
    // country property missing
  //}
//};

// Nested destructuring with default value
//const { 
  //name, 
  //address: { city, country = "Pakistan" } 
//} = person;

//console.log(name);
//console.log(city);
//console.log(country);

                   // Explain why changing a nested property affects the original object when using the spread operator.

                  // Increment IDs in an array of objects without mutating the original array.
                 // const users = [
  //{ id: 1, name: "iqra" },
  //{ id: 2, name: "Abdullah" },
  //{ id: 3, name: "Abdulrehman" }
//];
// Using map and spread operator to increment IDs
//const updatedUsers = users.map(user => ({
  //...user,
 // id: user.id + 1
//}));

//console.log(updatedUsers);
//console.log(users); // original array unchanged

                     // Explain the output when calling an object method via a variable reference (this context issue).

// Modify a function that destructures nested objects so it works even if some nested properties are missing.

// Merge multiple objects with the spread operator while controlling which properties get overwritten.

// Rewrite a for-loop object assignment using computed property syntax in an object literal.

// Use destructuring to extract the first and last elements from an array inside an object in a single line.

// Given an array of objects with nested scores, create a new array with name and total score.

// Find the object with the highest nested property value using array and object methods.

// Explain the effect of Object.defineProperty flags like enumerable, writable, and configurable.

// Dynamically add properties to an object based on user input.

// Use object destructuring to swap values between two properties.

// Flatten a nested object into a single-level object with dot-separated keys.