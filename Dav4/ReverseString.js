function reverse(arr){
    let length = arr.length;
    let half = Math.floor(length/2);
    for(let i=0;i<half;i++){
        let temp = arr[i];
        arr[i] = arr[length-1-i];
        arr[length-1-i] = temp;
    }
    return arr;
}

console.log(reverse(['h','e','l','l','o'])) // Output: ['o','l','l','e','h']