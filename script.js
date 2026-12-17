
const repository = {
    initialized: false,
    currentBranch: "main",
    commits: []
};

const commandInput = document.getElementById("command-input");
const runButton = document.getElementById("run-button");
const terminalOutput = document.getElementById("terminal-output");
const graphContainer = document.getElementById("graph-container");

function printOutput(message) {
    terminalOutput.textContent += "\n" + message;
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function updateRepositoryInfo() {
    document.getElementById("current-branch").textContent =
        repository.currentBranch;

    document.getElementById("commit-count").textContent =
        repository.commits.length;
}

function renderGraph() {
    graphContainer.replaceChildren();

    repository.commits.forEach((commit, index) => {
        if (index > 0) {
            const arrow = document.createElement("span");
            arrow.className = "commit-arrow";
            arrow.textContent = "→";
            graphContainer.appendChild(arrow);
        }

        const node = document.createElement("div");
        node.className = "commit-node";

        const id = document.createElement("strong");
        id.textContent = commit.id;

        const message = document.createElement("small");
        message.textContent = commit.message;

        node.append(id, message);
        graphContainer.appendChild(node);
    });
}

function executeCommand() {
    const command = commandInput.value.trim();

    if (!command) return;

    printOutput("$ " + command);

    if (command === "git init") {
        repository.initialized = true;
        printOutput("Initialized simulated Git repository.");
    }

    else if (command === "clear") {
        terminalOutput.textContent = "";
    }

    else if (command === "help") {
        printOutput(
            "Available commands:\n" +
            "git init\n" +
            "git status\n" +
            "git commit -m \"message\"\n" +
            "git log\n" +
            "clear\n" +
            "help"
        );
    }

    else if (!repository.initialized) {
        printOutput("Initialize the repository using git init.");
    }

    else if (command === "git status") {
        printOutput(
            "On branch " + repository.currentBranch +
            "\nTotal commits: " + repository.commits.length
        );
    }

    else if (command.startsWith("git commit -m ")) {
        const message = command
            .slice("git commit -m ".length)
            .replace(/^["']|["']$/g, "")
            .trim();

        if (!message) {
            printOutput("Error: commit message is required.");
        } else {
            const commit = {
                id: "c" + (repository.commits.length + 1),
                message: message
            };

            repository.commits.push(commit);

            printOutput(
                "[" + repository.currentBranch + " " +
                commit.id + "] " + commit.message
            );
        }
    }

    else if (command === "git log") {
        if (repository.commits.length === 0) {
            printOutput("No commits yet.");
        } else {
            [...repository.commits].reverse().forEach(commit => {
                printOutput(commit.id + " " + commit.message);
            });
        }
    }

    else {
        printOutput("Unknown command. Type help.");
    }

    commandInput.value = "";
    updateRepositoryInfo();
    renderGraph();
}

runButton.addEventListener("click", executeCommand);

commandInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        executeCommand();
    }
});

updateRepositoryInfo();
renderGraph();
