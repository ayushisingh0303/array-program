let arr=[2,3,4,5,9];
let freq ={};
for(let i=0;i<arr.length;i++){
    let num = arr[i];
    if(freq[num]){
        freq[num]++;
    }
    else{
        freq[num]++
    }
}
console.log(freq);