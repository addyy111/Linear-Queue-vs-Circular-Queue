/* LINEAR QUEUE */
let linearSize = 5;
let linearQueue = new Array(linearSize);
let lFront = -1, lRear = -1;

function renderLinear() {
    let q = document.getElementById("linearQueue");
    q.innerHTML = "";
    for (let i = 0; i < linearSize; i++) {
        let d = document.createElement("div");
        d.className = "box";
        d.innerText = linearQueue[i] ?? "";
        q.appendChild(d);
    }
}

function linearEnqueue() {
    let v = document.getElementById("linearVal").value;
    if (v === "") return;
    if (lRear === linearSize - 1) { alert("Linear Queue Overflow"); return; }
    if (lFront === -1) lFront = 0;
    lRear++;
    linearQueue[lRear] = v;
    renderLinear();
}

function linearDequeue() {
    if (lFront === -1 || lFront > lRear) { alert("Linear Queue Empty"); return; }
    linearQueue[lFront] = "";
    lFront++;
    if (lFront > lRear) lFront = lRear = -1;
    renderLinear();
}

renderLinear();

/* CIRCULAR QUEUE */
let circularSize = 5;
let circularQueue = new Array(circularSize);
let cFront = -1, cRear = -1;

function renderCircular() {
    let q = document.getElementById("circularQueue");
    q.innerHTML = "";
    for (let i = 0; i < circularSize; i++) {
        let d = document.createElement("div");
        d.className = "box";
        d.innerText = circularQueue[i] ?? "";
        q.appendChild(d);
    }
}

function circularEnqueue() {
    let v = document.getElementById("circularVal").value;
    if (v === "") return;
    if ((cRear + 1) % circularSize === cFront) { alert("Circular Queue Full"); return; }
    if (cFront === -1) cFront = 0;
    cRear = (cRear + 1) % circularSize;
    circularQueue[cRear] = v;
    renderCircular();
}

function circularDequeue() {
    if (cFront === -1) { alert("Circular Queue Empty"); return; }
    circularQueue[cFront] = "";
    if (cFront === cRear) { cFront = cRear = -1; }
    else { cFront = (cFront + 1) % circularSize; }
    renderCircular();
}

renderCircular();
