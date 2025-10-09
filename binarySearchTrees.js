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
        this.root = this.buildTree(cleanArr, 0, cleanArr.length - 1);

    }

     buildTree(arr, start, end) {

        if(start > end) {
            return null;
        }

        const mid = Math.floor((start + end) / 2);
        const node = new Node (arr[mid]);

        node.left = this.buildTree(arr, start, mid - 1);
        node.right = this.buildTree(arr, mid + 1, end);

        return node;
    }

    clean(arr) {

        const cleanArr = [...new Set(arr)].sort((a, b) => a -b)

        return cleanArr;
    }

    insert(value,  currentNode = this.root) {

        //base case 
        if(currentNode === null) {
             return new Node(value);
            
        }
        
        else{
            if(value < currentNode.value) {
            currentNode.left = this.insert(value, currentNode.left)
            } 
            else{
            currentNode.right = this.insert(value, currentNode.right)
        }
        }
        return currentNode;

    }

     // Add this method to the class to use prettyPrint easily
    prettyPrint(node = this.root, prefix = '', isLeft = true) {
        if (node === null) return;

        if (node.right !== null) {
            this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        }

        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);

        if (node.left !== null) {
            this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
        }
    }
}

const tree = new Tree([23,453,234,22,554,3,3,3,56]);

tree.insert(20234);
tree.prettyPrint();
