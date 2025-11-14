// ================= Stack Visualizer =================
let stack = [];
function renderStack() {
    const container = document.getElementById("stack-visualizer");
    container.innerHTML = '';
    for (let i = stack.length - 1; i >= 0; i--) {
        const div = document.createElement('div');
        div.className = 'ds-item';
        div.textContent = stack[i];
        container.appendChild(div);
    }
}
function pushStack() {
    const value = document.getElementById('stack-input').value;
    if (value === "") return;
    stack.push(value);
    document.getElementById('stack-input').value = '';
    renderStack();
}
function popStack() {
    if (stack.length === 0) return;
    stack.pop();
    renderStack();
}

// ================= Queue Visualizer =================
let queue = [];
function renderQueue() {
    const container = document.getElementById("queue-visualizer");
    container.innerHTML = '';
    for (let i = 0; i < queue.length; i++) {
        const div = document.createElement('div');
        div.className = 'ds-item';
        div.textContent = queue[i];
        container.appendChild(div);
        if (i < queue.length-1) {
            const arrow = document.createElement('span');
            arrow.className = 'ds-arrow';
            arrow.textContent = "→";
            container.appendChild(arrow);
        }
    }
}
function enqueueQueue() {
    const value = document.getElementById('queue-input').value;
    if (value === "") return;
    queue.push(value);
    document.getElementById('queue-input').value = '';
    renderQueue();
}
function dequeueQueue() {
    if (queue.length === 0) return;
    queue.shift();
    renderQueue();
}

// ================= LinkedList Visualizer =================
let linkedList = [];
function renderLinkedList() {
    const container = document.getElementById("linkedlist-visualizer");
    container.innerHTML = '';
    for (let i = 0; i < linkedList.length; i++) {
        const div = document.createElement('div');
        div.className = 'ds-item';
        div.textContent = linkedList[i];
        container.appendChild(div);
        if (i < linkedList.length-1) {
            const arrow = document.createElement('span');
            arrow.className = 'ds-arrow';
            arrow.textContent = "→";
            container.appendChild(arrow);
        }
    }
}
function insertAtEnd() {
    const value = document.getElementById('ll-input').value;
    if (value === "") return;
    linkedList.push(value);
    document.getElementById('ll-input').value = '';
    renderLinkedList();
}
function deleteFromFront() {
    if (linkedList.length === 0) return;
    linkedList.shift();
    renderLinkedList();
}

// ================= Tree Visualizer =================
// Simple Binary Tree Node and Logic
function TreeNode(val) {
    this.val = val;
    this.left = null;
    this.right = null;
}
let treeRoot = null;

function insertTreeNode(root, val) {
    if (!root) return new TreeNode(val);
    // Numeric insertion if possible, otherwise string
    let cmp = isNaN(val) ? val.localeCompare(root.val) : Number(val) - Number(root.val);
    if (cmp <= 0) root.left = insertTreeNode(root.left, val);
    else root.right = insertTreeNode(root.right, val);
    return root;
}

function insertTree() {
    const value = document.getElementById('tree-input').value;
    if (value === "") return;
    treeRoot = insertTreeNode(treeRoot, value);
    document.getElementById('tree-input').value = '';
    renderTree();
}

function clearTree() {
    treeRoot = null;
    renderTree();
}

function renderTree() {
    const container = document.getElementById("tree-visualizer");
    container.innerHTML = '';
    if (!treeRoot) return;
    // Level order traversal for visualization
    let levels = [];
    function traverseLevel(node, depth) {
        if (!node) return;
        if (!levels[depth]) levels[depth] = [];
        levels[depth].push(node);
        traverseLevel(node.left, depth + 1);
        traverseLevel(node.right, depth + 1);
    }
    traverseLevel(treeRoot, 0);
    levels.forEach((level, i) => {
        const levelDiv = document.createElement('div');
        levelDiv.className = 'tree-level';
        level.forEach(node => {
            const nodeDiv = document.createElement('div');
            nodeDiv.className = 'tree-node';
            nodeDiv.textContent = node.val;
            levelDiv.appendChild(nodeDiv);
        });
        container.appendChild(levelDiv);
    });
    renderTreeTraversal();
}

function renderTreeTraversal() {
    const output = [];
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        output.push(node.val);
        inorder(node.right);
    }
    inorder(treeRoot);
    const area = document.getElementById("tree-traversal");
    area.textContent = "Inorder Traversal: " + output.join(" → ");
}

// ================= Sorting Visualizer =================
let sortArray = [];
let sortBars = [];
let sortInterval = null;

function renderSort() {
    const container = document.getElementById("sort-visualizer");
    container.innerHTML = '';
    sortBars = [];
    for (let i = 0; i < sortArray.length; i++) {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = (15 + parseInt(sortArray[i]) * 3) + 'px';
        bar.style.width = "32px";
        bar.textContent = sortArray[i];
        sortBars.push(bar);
        container.appendChild(bar);
    }
}
function resetSort() {
    sortArray = [];
    renderSort();
}
function startSort() {
    const input = document.getElementById('sort-input').value;
    if (!input) return;
    sortArray = input.split(',').map(x => x.trim()).filter(x => x!=='').map(Number);
    renderSort();
    bubbleSortVisual();
}

// Bubble Sort Visualization
function bubbleSortVisual() {
    let i = 0, j = 0;
    function step() {
        if (i < sortArray.length) {
            if (j < sortArray.length - i - 1) {
                highlight(j, j + 1);
                if (sortArray[j] > sortArray[j + 1]) {
                    // Swap
                    let temp = sortArray[j];
                    sortArray[j] = sortArray[j + 1];
                    sortArray[j + 1] = temp;
                    renderSort();
                    highlight(j, j + 1);
                }
                j++;
                sortInterval = setTimeout(step, 400);
            } else {
                j = 0;
                i++;
                renderSort();
                markSorted(sortArray.length - i);
                sortInterval = setTimeout(step, 400);
            }
        } else {
            // Mark all bars as sorted
            for (let k = 0; k < sortBars.length; k++) {
                sortBars[k].classList.add('sorted');
            }
            clearTimeout(sortInterval);
        }
    }
    step();
}

function highlight(idx1, idx2) {
    sortBars.forEach(bar => bar.classList.remove('active'));
    if (sortBars[idx1]) sortBars[idx1].classList.add('active');
    if (sortBars[idx2]) sortBars[idx2].classList.add('active');
}
function markSorted(idx) {
    if (sortBars[idx]) sortBars[idx].classList.add('sorted');
}

// Initial renders
window.onload = function() {
    renderStack();
    renderQueue();
    renderLinkedList();
    renderTree();
    renderSort();
};