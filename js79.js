//reduce method

const userCart = [
    {productId:1,productName:"headPhone",price:2700},
    {productId:2,productName:"smartWatch",price:2400},
    {productId:3,productName:"Tv",price:80000}

]

const selectedItemPrice = userCart.reduce((totalPrice,currentProduct)=>{
    return totalPrice + currentProduct.price
},0)

console.log(selectedItemPrice)

//initial value dena pdegi vrna object object likha hua ayega yaha 0 di h value intitial

//totalPrice               currentProduct             return
//0                           {}                        2700
//2700                        2400                      5100
//5100                        80000                     85100