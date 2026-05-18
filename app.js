const menu = [
    { id: 1, name: "Burger", category: "Food", price: 5 },
    { id: 2, name: "Pizza", category: "Food", price: 8 },
    { id: 3, name: "Fries", category: "Food", price: 3 },
    { id: 4, name: "Sandwich", category: "Food", price: 4 },
    { id: 5, name: "Pasta", category: "Food", price: 7 },
    { id: 6, name: "Nuggets", category: "Food", price: 6 },
    { id: 7, name: "Hot Dog", category: "Food", price: 5 },
    { id: 8, name: "Tacos", category: "Food", price: 6 },
    { id: 9, name: "Coke", category: "Drink", price: 2 },
    { id: 10, name: "Pepsi", category: "Drink", price: 2 },
    { id: 11, name: "Water", category: "Drink", price: 1 },
    { id: 12, name: "Juice", category: "Drink", price: 4 },
    { id: 13, name: "Milkshake", category: "Drink", price: 5 },
    { id: 14, name: "Coffee", category: "Drink", price: 3 },
    { id: 15, name: "Tea", category: "Drink", price: 2 },
    { id: 16, name: "Brownie", category: "Dessert", price: 4 },
    { id: 17, name: "Ice Cream", category: "Dessert", price: 3 },
    { id: 18, name: "Cake", category: "Dessert", price: 6 },
    { id: 19, name: "Donut", category: "Dessert", price: 2 },
    { id: 20, name: "Waffles", category: "Dessert", price: 5 }
];

const div = document.querySelector('.container')
const nav = document.querySelector('.nav-btn')

let render = (arr) => {
    div.innerHTML = ""
    arr.map(item => {
        div.innerHTML += `
        <div class="card"><h1>${item.name}</h1>
        <h2>${item.category}</h2>
        <p>${item.price}</p>
        <button class="btn">Add to Cart</button></div>
        `
    })
}
render(menu)

let category = ['All' ,]

menu.map(item =>{
    if(!category.includes(item.category)){
        category.push(item.category)
        console.log(category);
    }

})
category.map((item , index) =>{
    nav.innerHTML += `
        <button onclick="changecategory(${index})" >${item}</button> 
    `
})
function changecategory(index){
    
    console.log(category[index]);
    if (index === 0 ){
        render(menu)
        return
    }

    let filter = menu.filter((item) => 
        item.category === category[index]
        )
        render(filter)   
}
