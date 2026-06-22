function palindrome(n){
   if(n < 0) return false;
   let reverse = 0;
   let Xcopy = n;
   while(n > 0){
    let remainder = n%10;
    reverse = (10 * reverse)+remainder;
    n = Math.floor(n/10);
   }
   return reverse == Xcopy;
}

console.log(palindrome(121))