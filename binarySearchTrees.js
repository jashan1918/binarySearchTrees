class Node {

    constructor(value = null, left = null, right = null) {

        this.value = value,
        this.left = left,
        this.right = right
    }
}

class Trees {

    constructor(arr) {
        this.root = this.buildTree(arr)
    }

     buildTree(arr) {

    //Sort the array
    const sortedArray = arr.sort((a, b) => a - b);
    console.log(sortedArray);

    //remove the duplicates from the array
    const uniqueSet = new Set(sortedArray);
    const uniqueArray = [...uniqueSet];

    console.log(uniqueArray);

    //Recursively build the tree

    recursiveBuildTree(uniqueArray) {
        
    }
    

}
}



const myTree= new Trees([23,234,32,54,45,45,675,25,2])