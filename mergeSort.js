function mergeSort(arr = []){
if (arr.length <= 1) return arr;

let mid = arr.length / 2;
let left = mergeSort(arr.slice(0, mid));
let right = mergeSort(arr.slice(mid));
return merge(left, right);
}

function merge(arr1 = [], arr2 = []){
    const newArr = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while(leftIndex < arr1.length && rightIndex < arr2.length){
        if(arr1[leftIndex] <= arr2[rightIndex]){
            newArr.push(arr1[leftIndex]);
            leftIndex++;
        }
        else{
            newArr.push(arr2[rightIndex]);
            rightIndex++;
        }
    }
    newArr.push(...arr1.slice(leftIndex));
    newArr.push(...arr2.slice(rightIndex));
    return newArr;
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));