function removeDuplicates(arr) {
   let x=0;
   for(let i=0;i<arr.length;i++){
    if(arr[i] > arr[x]){
        x = x+1;
        arr[x] = arr[i];
    }
   }
   return (x+1);
}

console.log(removeDuplicates([1, 2, 3, 2, 1])); // Output: [1, 2, 3]