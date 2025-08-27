//filter method

const numbers = [2,5,3,5,3,23,28,6]

const isOdd = numbers.filter(function(number){
    return number % 2 !== 0
})

console.log(isOdd)