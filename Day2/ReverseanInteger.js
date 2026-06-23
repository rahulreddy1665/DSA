function reverseInteger(n){
   let nCopy = n;
   n = Math.abs(n);
   let reverse = 0;
   while(n>0){
    let last = n % 10;
    reverse = (10 * reverse) + last;
    n = Math.floor(n/10);
   }
   return nCopy < 0 ? -reverse : reverse
}

console.log(reverseInteger(-12323232323))