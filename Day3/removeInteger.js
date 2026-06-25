function removeInteger(arr, num) {
   let x=0;
   for(let i=0;i<arr.length;i++){
    if(arr[i] !== num){
        arr[x] = arr[i];
        x = x+1;
    }
   }
   return x;
}


console.log(removeInteger([1, 2, 3, 2, 1], 2)); // Output: [1, 3, 1]