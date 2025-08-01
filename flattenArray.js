function flattenArray(arr) {
    let flattenArr = []
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            let newArray=flattenArray(arr[i])
           flattenArr.push(...newArray)
        }
        else {
            flattenArr.push(arr[i])
            
        }
       
    }
     return flattenArr
    
}

//For the purpose of user debugging.
flattenArray([1, [2, [3, 4], 5], 6]);

