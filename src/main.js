import { createStore } from "redux";
import profileReducer from "./profileReducer";

import {
    addProfile,
    removeProfile,
    calculateAverageAge
} from "./actions";

const store = createStore(profileReducer);

store.subscribe(() => {
    console.log(store.getState());
    updateAverageAge();
});

const profileList = document.querySelector("#profileList");
const averageAge = document.querySelector("#averageAge");

const renderProfiles = () => {

    profileList.innerHTML = "";

    const state = store.getState();

    state.profiles.forEach(profile => {

        profileList.innerHTML += `
        <li>
            ${profile.id}. ${profile.name} (${profile.age} years old)
        </li>
        `;

    });

}

const updateAverageAge = () => {

    renderProfiles();

    const state = store.getState();

    if (state.profiles.length === 0) {
        averageAge.textContent = "";
    } else {
        averageAge.textContent = `Average Age: ${state.averageAge.toFixed(2)}`;
    }

}

const addProfileBtn = document.querySelector("#addProfile");
const removeProfileBtn = document.querySelector("#removeProfile");

const profileId = document.querySelector("#profileId");
const profileName = document.querySelector("#profileName");
const profileAge = document.querySelector("#profileAge");

const removeId = document.querySelector("#removeId");

const addProfileHandler = () => {

    const profile = {
        id: Number(profileId.value),
        name: profileName.value,
        age: Number(profileAge.value)
    };

    store.dispatch(addProfile(profile));
    store.dispatch(calculateAverageAge());

    profileId.value = "";
    profileName.value = "";
    profileAge.value = "";

}

const removeProfileHandler = () => {

    store.dispatch(removeProfile(Number(removeId.value)));
    store.dispatch(calculateAverageAge());

    removeId.value = "";

}

addProfileBtn.addEventListener("click", addProfileHandler);
removeProfileBtn.addEventListener("click", removeProfileHandler);

updateAverageAge();