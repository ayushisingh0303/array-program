let arr = [10, 20, 30, 40];
let target = 30;
let found = false;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
        console.log("element found on the index", i);
        found = true;
        break;
    }
}

if (found === false) {
    console.log("element not found");
}