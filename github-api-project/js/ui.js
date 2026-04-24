export function showLoading() {
    document.getElementById("loading").classList.remove("hidden");
}

export function hideLoading() {
    document.getElementById("loading").classList.add("hidden");
}

export function showError(message) {
    document.getElementById("error").innerText = message;
}

export function clearUI() {
    document.getElementById("profile").innerHTML = "";
    document.getElementById("error").innerText = "";
}

export function displayUser(user, repos) {
    const profileDiv = document.getElementById("profile");

    const topRepos = repos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5);

    const repoHTML = topRepos.map(repo => `
        <p>
          🔗 <a href="${repo.html_url}" target="_blank">${repo.name}</a>
          ⭐ ${repo.stargazers_count}
        </p>
    `).join("");

    profileDiv.innerHTML = `
        <img src="${user.avatar_url}" width="100">
        <h2>${user.name || user.login}</h2>
        <p>${user.bio || "No bio available"}</p>

        <p>👥 Followers: ${user.followers}</p>
        <p>📦 Repos: ${user.public_repos}</p>

        <h3>Top Repositories</h3>
        ${repoHTML}
    `;
}