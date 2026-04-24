import { fetchUser, fetchRepos } from "./api.js";
import { showLoading, hideLoading, showError, clearUI, displayUser } from "./ui.js";

const input = document.getElementById("username");
const button = document.getElementById("searchBtn");

// 🔥 Debounce function
function debounce(func, delay) {
    let timeout;
    return function () {
        clearTimeout(timeout);
        timeout = setTimeout(func, delay);
    };
}

// Main function
async function getUser() {
    const username = input.value.trim();

    if (!username) return;

    clearUI();
    showLoading();

    try {
        const user = await fetchUser(username);
        const repos = await fetchRepos(user.repos_url);

        displayUser(user, repos);

    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

// Events
button.addEventListener("click", getUser);

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") getUser();
});

// 🔥 Optional: Auto search while typing
const debouncedSearch = debounce(getUser, 500);
input.addEventListener("input", debouncedSearch);