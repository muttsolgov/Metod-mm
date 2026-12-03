// let user = {
//     name: "Maga",

// }

// getName(){

// }

// let arr = [ "киви", "Апельсин","Банан"]
////          0          1         2

// console.log(arr.find((item)=> item == "Апельсин"));

// // let car = ["БМВ","МЕРС","АУДИ"]
// // console.log(car.find((item)=> item == "АУДИ"));

// let fruit = arr.find((item , index , array)=>{
//     console.log(index);
    
//     return item == "Апельсин"

// })
// console.log(fruit);

// // filter() - ищет элементы из массива и возвращает все что совподает с условием 

// let arr = [ "киви", "Апельсин","Банан"]
// ////          0          1         2
// let fruitFilter = arr2.filter((item)=> item == "Банан" || item == "Апельсин")

// let phone = ["Iphone","Samsung","pocco","redmi"]

// let phoneFilter = phone.filter((item)=> item == "Iphone" || item == "Samsung" || item == "redmi")
// console.log(phoneFilter);

let arr3 = ["Киви","Апельсин","Банан"]
console.log(arr3);

let newArray = arr3.map((item)=>{
    return "Фрукт: " + item
})

console.log(newArray);
/*
Методы arr.reduce и arr.reducRight используются для вычесления 
квкого нибудь единого значения на основе всего массива.

Функция применяется по очереди ко всем элементам массива и "переносит" свой результат на следующий вызов
*/

let numbers = [ 22,1,2,7,6,2,1,5]
let result = numbers.reduce((sum, item) => sum + item, 0);
console.log(result);

