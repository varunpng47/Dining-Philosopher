function createPhilosophers() {

    let num =
    document.getElementById("num").value;

    let table =
    document.getElementById("table");

    table.innerHTML = "";

    for (let i = 1; i <= num; i++) {

        table.innerHTML += `
        <div class="philosopher"
        id="phil${i}">
            Philosopher ${i}
            <br>
            Status:
            <span id="status${i}">
            Thinking
            </span>
        </div>
        `;
    }
}

function startSimulation() {

    let num =
    document.getElementById("num").value;

    let output =
    "Dining Philosopher Simulation\n\n";

    for (let i = 1; i <= num; i++) {

        let states = [
            "Thinking",
            "Hungry",
            "Eating"
        ];

        let randomState =
        states[
        Math.floor(
        Math.random() *
        states.length)];

        document.getElementById(
        `status${i}`
        ).innerText =
        randomState;

        output +=
        `Philosopher ${i}: `
        + randomState + "\n";
    }

    output +=
    "\nSimulation Completed Successfully.";

    document.getElementById(
    "output").innerText =
    output;
}