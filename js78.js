//reduce method

const numbers = [1,2,3,4,5,10]

//aim: sum of all numbers in array

const sum = numbers.reduce((accumulator,currentValue)=>{
    return accumulator + currentValue
},100)                          //jo 100 likha h yeh initial value pass kri h ese bhi kr skte h
                               //or usko remove bhi kr skte h

console.log(sum)

//ese chalta h yeh reduce method

//accumulator   ,    currentValue   ,   return
//    1         ,        2          ,     3
//    3         ,        3          ,     6
//    6         ,        4          ,     10
//    10        ,        5          ,     15
//    15        ,        10         ,     25

// accumulator or currentValue isiliye used kara h kyuki companies me isi nam k parameters 
//rkhte h log zadatar
