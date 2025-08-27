//sort method

const numbers = [3,1,60,527,5219,628,792]
// numbers.sort()
// console.log(numbers)
//esa ascii value ki wajah se hua h

numbers.sort((a,b)=>{
    return a-b             //agr ascending order me jamana h to esa krenge
})

console.log(numbers)

numbers.sort((a,b)=>{
    return b-a
})

console.log(numbers)      //descending order ke lie easa krenge

//agr dekhna h keh kesa work kr rha h to part 1 7:20:33 par h