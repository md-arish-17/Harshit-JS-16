//filter method

const numbers = [1,3,6,8,9,5,75]

//filter method hmesha boolean value return kerege ya toh true ya false

const isEven = numbers.filter(function(number){
    return number % 2 === 0
})

console.log(isEven)