// let obj={};
// let newObject=new Object()
//  console.log(obj);
//  console.log(newObject);

// let product={
//     title:"Alma",
//     price:80,

// }
// product.title="Banan"
// product.price=120

// product["price"]=160

// product.discount=10;
// delete product.price;
// console.log(product);
// console.log(product.title);
// console.log(product.price);

// let user={
//     name:"Sultan",
//     age:15,
//     adress:{
//         street:"Gogol",
//         number:81,
//     }
// }
// user.adress.street="Manas"
// user.adress.number=121
// user.adress.city="Bishkek"
// delete user.adress.number;

// let{name,age,adress:{street,number,city}}=user;
// console.log(name);
// console.log(user);


// let user1={
//     name:"Ayjigit",
//     age:17,

// }
// let user2={
//     city:"Naryn",
//     student:true,
//     ...user1
// }
// console.log(user2);
// const box=document.getElementById("box");
// box.innerHTML=`<div>
//     <h2>${user2.name}</h2>
//     <p>${user2.city}</p>
// </div>`

let product1={
    title:"Mandarin",
    price:180,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv7D1X1WwcCVv5nNlryjKCHJe0dhY8OwpzDw&s",
    weight:4,
}

const box3=document.getElementById("box2");
box3.innerHTML=`<div>
    <h1>${product1.title}</h1>
    <h1>${product1.weight*product1.price}som </h1>
    <img src="${product1.image}" alt="">
    <h1> ${product1.weight} kg </h1>
    
</div>`
