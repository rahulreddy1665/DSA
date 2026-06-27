function bestTImetobuy(prices){
 let minPrices = prices[0];
 let maxPrice = 0;
 for(let i=1;i<prices.length;i++){
    if(prices[i]-minPrices > maxPrice){
        maxPrice = prices[i]-minPrices;
    }
    if(prices[i]< minPrices){
        minPrices = prices[i];
    }
 }
 return maxPrice;
}

console.log(bestTImetobuy([7,1,5,3,6,4])); // Output: 5
console.log(bestTImetobuy([7,6,4,3,1])); // Output: 0