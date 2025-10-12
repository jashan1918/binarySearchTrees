class Node {
  constructor(value = null, left = null, right = null) {
    (this.value = value), (this.left = left), (this.right = right);
  }
}

class Tree {
  constructor(arr) {
    const cleanArr = this.clean(arr);
    console.log(cleanArr);
    this.root = this.buildTree(cleanArr, 0, cleanArr.length - 1);
  }

  buildTree(arr, start = 0, end = arr.length - 1) {
    if(!arr.length) return null;

    if (start > end) {
      return null;
    }

    const mid = Math.floor((start + end) / 2);
    const node = new Node(arr[mid]);

    node.left = this.buildTree(arr, start, mid - 1);
    node.right = this.buildTree(arr, mid + 1, end);

    return node;
  }

  clean(arr) {
    const cleanArr = [...new Set(arr)].sort((a, b) => a - b);

    return cleanArr;
  }

  insert(value, currentNode = this.root) {

    // If the tree is empty
  if (this.root === null) {
    this.root = new Node(value);
    return this.root;
  }

    //base case
    if (currentNode === null) {
      return new Node(value);
    } 

    //recursion part
   if (value < currentNode.value) {
  currentNode.left = this.insert(value, currentNode.left);
} else if (value > currentNode.value) {
  currentNode.right = this.insert(value, currentNode.right);
}

    
    return currentNode;
  }

  delete(value, currentNode = this.root) {
    //check if the value exists in the tree
    if (currentNode.value === null) {
      console.log("this value doesn't exist in the tree");
      return null;
    }

    if (currentNode.value === value) {
      if (currentNode.left === null && currentNode.right === null) {
        return null;
      } else if (currentNode.left !== null && currentNode.right === null) {
        return currentNode.left;
      } else if (currentNode.left === null && currentNode.right !== null) {
        return currentNode.right;
      } else {
        // Two children
        let minRight = this.findMin(currentNode.right);
        currentNode.value = minRight.value;
        currentNode.right = this.delete(minRight.value, currentNode.right);
        return currentNode;
      }
    }

    if (currentNode.value === value) {
      return currentNode;
    } else if (value < currentNode.value) {
      currentNode.left = this.find(value, currentNode.left);
    } else {
      currentNode.right = this.find(value, currentNode.right);
    }
  }
  //find min function used to find the successor of the 2 child node when it is being deleted
  findMin(node) {

     if (node === null) return null;
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }

  //find method to find a node in the tree

  find(value, currentNode = this.root) {
    if (currentNode === null) {
      console.log("this value doesn't exist");
      return null;
    }

    if (currentNode.value === value) {
      return currentNode;
    }

    if (value < currentNode.value) {
      currentNode = this.find(value, currentNode.left);
    } else {
      currentNode = this.find(value, currentNode.right);
    }

    return currentNode;
  }

  levelOrderForEach(callback) {
    //check if the parameter sent is a callback or not
    if(typeof callback !== "function") {
      throw new TypeError("The callback argument must be a function");
    }

    let currentNode = this.root;
    let queue = [this.root];
    let head = 0;

    //checking if the tree is empty
    if (currentNode === null) {
      return "the tree is empty";
    }
    while (queue.length > 0) {
      const node = queue.shift();
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

   preOrderForEach(callback, currentNode = this.root) {
    //check if the callback is a funcion
    if(typeof callback !== "function") {
      throw new TypeError("the callback isnt a function");
    }

    //check if the tree is empty
    if(this.root === null) return "the tree is empty";

    //Base Case
    if(!currentNode) return;

    //recursion part
    callback(currentNode);
    this.preOrderForEach(callback, currentNode.left);
    this.preOrderForEach(callback, currentNode.right);

    

  }

    inOrderForEach(callback, currentNode = this.root) {

      //check if the callback is a function
      if(typeof callback !== "function") {
        throw new TypeError("the callback isnt a function");
      }

      //check if the tree is empty
      if(this.root === null) return "the tree is empty";

      //base Case
      if(!currentNode) {
        return;
      }
      // recursion part

      this.preOrderForEach(callback, currentNode.left);
    callback(currentNode);
      this.preOrderForEach(callback, currentNode.right);

    }

    postOrderForEach(callback, currentNode = this.root) {

      //check if callback is a function
      if(typeof callback !== "function") {
        throw new TypeError("the callback is not a function!");
      }

      //check if the tree is empty
      if(this.root === null) return "the tree is empty";

      //check the base case
      if(!currentNode) {
        return;
      }

      //recursion part

      this.postOrderForEach(callback, currentNode.left);
      this.postOrderForEach(callback, currentNode.right);
      callback(currentNode);

    }

    height(value) {
      //find the node by calling the find method
      const node = this.find(value);
      if(!node) return null;
      return this.#heightHelper(node)

    }


      #heightHelper(node) {
        if(!node) return -1
        const leftHeihght = this.#heightHelper(node.left);
        const rightHeight = this.#heightHelper(node.right);
        return Math.max(leftHeihght, rightHeight) +1;
      }


      isBalanced(currentNode) {

        if(!this.root) return true;

        //baseCase
        if(!currentNode) return true;

        const leftBalanced = this.isBalanced(currentNode.left);
        const rightBalanced = this.isBalanced(currentNode.right);

        if(!leftBalanced || !rightBalanced) return false;

        const leftHeight = this.height(currentNode.left);
        const rightHeight= this.height(currentNode.right);

        if(Math.abs(leftHeight - rightHeight) > 1) return false;

        return true;
      }

      rebalance() {
        const newArr = [];

       (this.inOrderForEach(node => newArr.push(node.value)));
        // console.log(newArr);

       this.root = this.buildTree(newArr);
      }
   

    
  // Add this method to the class to use prettyPrint easily
  prettyPrint(node = this.root, prefix = "", isLeft = true) {
    if (node === null) return;

    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false
      );
    }

    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);

    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  }
}

export default Tree;