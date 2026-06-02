let arr = [5,4,6,8,9,3];

arr.sort((a, b) => {
    return (a % 2) - (b % 2);
});

console.log(arr);