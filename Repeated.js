function twoRepeated(arr) {
    let size = arr.length;
    let count = new Array(size).fill(0);
    let x = -1, y = -1;

    for (let i = 0; i < size; i++) {
        if (count[arr[i]] === 1) {
            if (x === -1) 
                x = arr[i];
            else 
                y = arr[i];
        } else {
            count[arr[i]]++;
        }
    }

    return [x, y];
}
