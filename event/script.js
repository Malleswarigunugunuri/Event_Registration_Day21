const eventList = document.getElementById("eventList");
const eventTitle = document.getElementById("eventTitle");
const eventDesc = document.getElementById("eventDesc");
const countSpan = document.getElementById("count");
const registerBtn = document.getElementById("registerBtn");
const unregisterBtn = document.getElementById("unregisterBtn");
const addEventBtn = document.getElementById("addEventBtn");

let events = [
    { title: "Music Concert", desc: "Live music show", count: 0 },
    { title: "Tech Seminar", desc: "Technology talk", count: 0 },
    { title: "Sports Meet", desc: "Outdoor games", count: 0 }
];

let selectedEventIndex = null;

function displayEvents() {
    eventList.innerHTML = "";
    events.forEach((event, index) => {
        const li = document.createElement("li");
        li.textContent = event.title;
        li.addEventListener("click", () => selectEvent(index));
        eventList.appendChild(li);
    });
}

displayEvents();

function selectEvent(index) {
    selectedEventIndex = index;
    eventTitle.textContent = events[index].title;
    eventDesc.textContent = events[index].desc;
    countSpan.textContent = events[index].count;
}

registerBtn.addEventListener("click", () => {
    if (selectedEventIndex === null) {
        alert("Please select an event first");
        return;
    }
    events[selectedEventIndex].count++;
    countSpan.textContent = events[selectedEventIndex].count;
});

unregisterBtn.addEventListener("click", () => {
    if (selectedEventIndex === null) {
        alert("Please select an event first");
        return;
    }
    if (events[selectedEventIndex].count > 0) {
        events[selectedEventIndex].count--;
        countSpan.textContent = events[selectedEventIndex].count;
    }
});

addEventBtn.addEventListener("click", () => {
    const title = prompt("Enter event title:");
    const desc = prompt("Enter event description:");

    if (!title || !desc) {
        alert("Invalid input");
        return;
    }

    events.push({ title: title, desc: desc, count: 0 });
    displayEvents();
});
