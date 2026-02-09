

const numbers =[12, 23, 34, 45, 32, 23];

for(let i=0; i< numbers.length; i++)
{
    const number = numbers[i];
    // console.log(number);
}

// for of ---> best for array
// for( let num of numbers){
//     console.log(num);
// }


const products = [
    {id: 1, name: 'walton phone', price: 25000},
    {id: 2, name: 'Samsung', price: 35000 },
    {id: 3, name: 'nokia old phone', price: 3500},
    {id: 4, name: 'Walton laptop', price: 40000},
    {id: 5, name: 'Lenevo Laptop', price: 54500},
    {id: 6, name: 'key board', price: 2500},
    {id: 7, name: 'walton frize', price: 38000},
    {id: 8, name: 'samsung Phone', price: 35000},
    {id: 9, name: 'Apple Phone', price: 15000},
    {id: 9, name: 'M1 chip laptop', price: 15000},
    {id: 9, name: 'Mack Phone', price: 15000},
]

// for(let product of products)
// {
//     console.log(product);
// }

function matchedProducts(products, search){
    const matched =[];
    for (let product of products){
        // console.log(product);
        // console.log(product.name.includes(search));//  ache ki na
        // casesansetive remove korar jonno...sob lower case kore neoa
        if (product.name.toLowerCase().includes(search.toLowerCase())){
            matched.push(product);
        }
    }
    return matched;
}

const result = matchedProducts(products, 'Phone');
console.log(result);


/**
 // product ache kina check
function matchedProducts(products, search){
    const matched =[];
    for (let product of products){
        // console.log(product);
        console.log(product.name.includes(search));
        // if (product.name.includes(search)){
        //     matched.push(product);
        // }
    }
}

const result = matchedProducts(products, 'walton');
console.log(result);

*/
