class Node {

    constructor(value = null, left = null, right = null) {

        this.value = value,
        this.left = left,
        this.right = right
    }
}

class Tree {

    constructor(arr) {

        const cleanArr = this.clean(arr);
        console.log(cleanArr);
        // const root = buildTree(cleanArr);

    }

    

    clean(arr) {

        const cleanArr = [...new Set(arr)].sort((a, b) => a -b)

        return cleanArr;
    }
}

const tree = new Tree([23,453,234,22,554,3,3,3,56])
