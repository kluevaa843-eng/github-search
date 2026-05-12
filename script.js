const input = document.getElementById('search');
const autocomplete = document.getElementById('autocomplete');
const repositories = document.getElementById('repositories');
let timeout;
input.addEventListener('input', async () => {
    clearTimeout(timeout);
    timeout = setTimeout(async () => {
    const value = input.value;
    if ( value === '') {
        autocomplete.innerHTML = '';
        return;
    }
    const response = await fetch(
        `https://api.github.com/search/repositories?q=${value}`
    );
    const data = await response.json();
    const repos = data.items.slice(0, 5);
    autocomplete.innerHTML = '';
    repos.forEach((repo) => {
        const li = document.createElement('li');
        li.textContent = repo.name;
        li.addEventListener('click', () => {
            addRepository(repo);
        });
        autocomplete.appendChild(li);
});
    }, 500)

});
function addRepository(repo) {
    const repoElement = document.createElement('div');
    repoElement.classList.add('repo');
    repoElement.innerHTML = `
    <p>Name: ${repo.name}</p>
    <p>Owner: ${repo.owner.login}</p>
    <p>Stars: ${repo.stargazers_count}</p>
    <span class="remove-btn">X</span>
    `;
    const removeBtn = repoElement.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        repoElement.remove();
    });
    repositories.appendChild(repoElement);
    input.value = '';
    autocomplete.innerHTML = '';
}