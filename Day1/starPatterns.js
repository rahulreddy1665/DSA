function starPattern(arr){
    for(let i=0;i<arr.length;i++){
        var row = "";
     for(let j=0;j<i+1;j++){
        row = row + "*";
     }
      console.log(row);
    }
   
}

console.log(starPattern([1,2,3,4,5]))