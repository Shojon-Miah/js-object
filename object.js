
const engineer = {
    name: 'Jankar Mahbub',
    occupation: 'Software Enginner',
    id: 1254,
    address: 'USA',
    isSingle: false,
    // object er modde array
    friends: ["rakib", 'Razz', 'Sakib khan'],
    // array er modde object
    movies: [{name: 'borbad', year: 2025}, 
             {name: 'shikari', year: 2020}],
    // object er modde function
    programmer: function(){
        console.log("founder of programming hero");
    },
    
    // object er modde object
    car: {
        brand: 'tesla',
        price: 50000000,
        made: 2025,
        manufacture: {
            company: 'Tesla',
            country: 'USA',
            ceo: 'Elon Mask'
        }
    }
}

// console.log(engineer);
// console.log(engineer.friends);
// console.log(engineer.car.brand);
// console.log(engineer.car.manufacture.company);

console.log(engineer.programmer);
engineer.programmer();