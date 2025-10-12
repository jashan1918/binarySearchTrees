import Tree from "./binarySearchTrees.js";

function randomArray() {

    const array = [];
    for(let i = 0; i < 5; i++) {
        array.push(Math.floor(Math.random() * 100));
    }

    return array;
}


const seed = randomArray(12);
console.log("seed array:", seed);

const tree = new Tree(seed); // constructor should build a balanced tree
console.log("is balanced (initial)?", tree.isBalanced());
console.log("pretty tree:");
tree.prettyPrint && tree.prettyPrint(); // call if implemented

// 3) Print traversals
console.log("\nlevel order:");
tree.levelOrderForEach(node => console.log(node.value));

console.log("\npre-order:");
tree.preOrderForEach(node => console.log(node.value));

console.log("\npost-order:");
tree.postOrderForEach(node => console.log(node.value));

console.log("\nin-order (should be sorted):");
tree.inOrderForEach(node => console.log(node.value));

// 4) Unbalance: insert several large numbers > 100
const heavy = [101, 102, 103, 104, 105];
console.log("\nInserting to unbalance:", heavy);
heavy.forEach(v => tree.insert(v));



console.log("is balanced (after inserts)?", tree.isBalanced());
console.log("pretty tree (after inserts):");
tree.prettyPrint && tree.prettyPrint();


// 5) Rebalance
console.log("\nRebalancing...");
tree.rebalance();

tree.prettyPrint();

console.log("is balanced (after rebalancing)?", tree.isBalanced());

// 3) Print traversals
console.log("\nlevel order:");
tree.levelOrderForEach(node => console.log(node.value));

console.log("\npre-order:");
tree.preOrderForEach(node => console.log(node.value));

console.log("\npost-order:");
tree.postOrderForEach(node => console.log(node.value));

console.log("\nin-order (should be sorted):");
tree.inOrderForEach(node => console.log(node.value));

