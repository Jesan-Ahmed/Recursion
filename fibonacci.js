function fibs(num){
    if(num === 1){
        return [0]
    }
    else if(num === 2){
        return [0, 1];
    }

    const arr = [0, 1];
    for(let i = 3; i <=num; i++){
        let newNum = arr[i - 2] + arr[i - 3];
        arr.push(newNum);
    }
    return arr;
}
// fibs(8);

function fibsRec(num){
    if(num === 1){
        return [0]
    }
    else if(num === 2){
        return [0, 1];
    }else{
        const prevArr = fibsRec(num-1);
        const next = prevArr[prevArr.length -1] + prevArr[prevArr.length -2];
        return [...prevArr, next];
    }
}
console.log(fibsRec(8));