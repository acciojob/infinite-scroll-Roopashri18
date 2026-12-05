//your code here!
const list = document.getElementById("infi-list");

// Function to add list items
function addItems(count) {
    for (let i = 0; i < count; i++) {
        const li = document.createElement("li");

        li.textContent = `Item ${list.children.length + 1}`;

        list.appendChild(li);
    }
}

// Add 10 items initially
addItems(10);

// Detect scrolling
list.addEventListener("scroll", function() {

    // Check whether the user has reached the bottom
    if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {

        // Add 2 more items
        addItems(2);

    }

});
