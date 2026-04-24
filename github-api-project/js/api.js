export async function fetchUser(username) {
    const res = await fetch(`https://api.github.com/users/${username}`);

    if (!res.ok) {
        throw new Error("User not found");
    }

    return await res.json();
}

export async function fetchRepos(repoUrl) {
    const res = await fetch(repoUrl);

    if (!res.ok) {
        throw new Error("Failed to fetch repos");
    }

    return await res.json();
}