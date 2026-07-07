import { createStore } from "redux";
import profileReducer from "./profileReducer";
import { addProfile, removeProfile, calculateAverageAge } from "./action";

// 1. Create Store
const store = createStore(
    profileReducer,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// 2. DOM Elements
const idInput = document.querySelector("#userId");
const nameInput = document.querySelector("#userName");
const ageInput = document.querySelector("#userAge");
const userList = document.querySelector("#userList");
const averageAgeDisplay = document.querySelector("#averageAge");
const addButton = document.querySelector("#addData");
const removeIdInput = document.querySelector("#removeIdInput");
const removeButton = document.querySelector("#removeData");
// Exercise 4 Setup
const profiles = [  
    { id: 1, name: "Alice", age: 25 },  
    { id: 2, name: "Bob", age: 30 },  
    { id: 3, name: "Charlie", age: 35 }
];

const renderProfiles = (profilesArray) => {
    if (!userList) return;
    userList.innerHTML = profilesArray.map((profile) => {
        return `
            <li> 
                <strong>${profile.name}</strong> (${profile.age} years old)
                <button onclick="removeProfileHandler(${profile.id})">Remove</button>
            </li>
        `;
    }).join("");
};

// Exercise 5: Render average age function
const updateAverageAge = () => {
    const state = store.getState();
    if (averageAgeDisplay) {
        averageAgeDisplay.innerText = `Average Age: ${state.averageAge.toFixed(1)}`;
    }
};

// Core Synchronizer Function
const updateProfileList = () => {
    const state = store.getState();
    
    // FIXED: Target userList instead of function name, and updated ${id} to ${profile.id}
    userList.innerHTML = state.profiles.map((profile) => {
        return `
            <li> 
                <strong>${profile.name}</strong> (${profile.age} years old)
                <button onclick="removeProfileHandler(${profile.id})">Remove</button>
            </li>
        `;
    }).join("");

    updateAverageAge();
};


const removeProfileFormHandler = () => {
    // Parse the ID typed into the input field
    const idValue = parseInt(removeIdInput.value, 10);

    // If it's a valid number, dispatch the remove and recalculate actions
    if (!isNaN(idValue)) {
        store.dispatch(removeProfile(idValue));
        store.dispatch(calculateAverageAge());
    }

    // Clear the input box out
    removeIdInput.value = "";
};

// 3. Store Subscription
store.subscribe(() => {
    console.log("State updated:", store.getState());
    updateProfileList();
});

// 4. Input Form Handler
const addProfileHandler = () => {
    const nameValue = nameInput.value.trim();
    const ageValue = parseInt(ageInput.value, 10);
    const idValue = parseInt(idInput.value, 10);

    if (nameValue && !isNaN(ageValue) && !isNaN(idValue)) {
        store.dispatch(addProfile({ id: idValue, name: nameValue, age: ageValue }));
        store.dispatch(calculateAverageAge());
    }

    // Clear inputs
    idInput.value = "";
    nameInput.value = "";
    ageInput.value = "";
};

// 5. Global Window Handler for Action Buttons
window.removeProfileHandler = (id) => {
    store.dispatch(removeProfile(id));
    store.dispatch(calculateAverageAge());
};

// 6. Hook up Event Listeners
addButton.addEventListener("click", addProfileHandler);
removeButton.addEventListener("click", removeProfileFormHandler);
// 7. Initial Loads
updateProfileList(); 
updateAverageAge();
renderProfiles(profiles); // Shows the static Exercise 4 items initially

// ==========================================
// EXERCISE 6: DISPATCH ACTIONS PLAYGROUND
// ==========================================
console.log("--- Starting Exercise 6 Dispatches ---");

store.dispatch(addProfile({ id: 4, name: "David", age: 40 }));
store.dispatch(calculateAverageAge());

store.dispatch(addProfile({ id: 5, name: "John", age: 45 }));
store.dispatch(calculateAverageAge());

store.dispatch(removeProfile(1)); // Removes Alice if she exists, or 4 for David
store.dispatch(calculateAverageAge());

console.log("--- Exercise 6 Dispatches Complete ---");