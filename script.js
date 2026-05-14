const input = document.getElementById('search');
const autocomplete = document.getElementById('autocomplete');
const repositories = document.getElementById('repositories');
const loader = document.getElementById('loader');
const addedRepos = new Set();
let timeout;
input.addEventListener('input', async () => {
    clearTimeout(timeout);
    timeout = setTimeout(async () => {
    const value = input.value.trim();
    autocomplete.innerHTML = '';
    if (!value) return;
    loader.classList.remove('hidden');
    const query = encodeURIComponent(value);
    try {
    const response = await fetch(
        `https://api.github.com/search/repositories?q=${query}&per_page=20`
    );
    if (!response.ok) {
        throw new Error('Request Error');
    }
    const data = await response.json();
    loader.classList.add('hidden');
    const filtered = [];
    for (let repo of data.items) {
        if (!addedRepos.has(repo.id)) {
            filtered.push(repo);
        }
        if (filtered.length === 5) break;
    }
    if (filtered.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'Ничего не найдено';
        autocomplete.appendChild(li);
        return;
    }


    
    filtered.forEach((repo) => {
        const li = document.createElement('li');
        li.textContent = `${repo.owner.login}/${repo.name}`;
        li.addEventListener('click', () => {
            addRepository(repo);
        });
        autocomplete.appendChild(li);
});
 } catch (error) {
    const li = document.createElement('li');
    li.textContent = 'Error';
    li.style.color = 'red';
    autocomplete.appendChild(li);
    } finally {
    loader.classList.add('hidden');
    }
    }, 1000);

});
function addRepository(repo) {
    if (addedRepos.has(repo.id)) return;
    addedRepos.add(repo.id);

    const repoElement = document.createElement('div');
    repoElement.classList.add('repo');
    const name = document.createElement('p');
    name.textContent = `Name: ${repo.name}`;
    const owner = document.createElement('p');
    owner.textContent = `Owner: ${repo.owner.login}`;
    const stars = document.createElement('p');
    stars.textContent = `Stars: ${repo.stargazers_count}`;
    const removeBtn = document.createElement('span');
    removeBtn.textContent = 'X';
    removeBtn.classList.add('remove-btn');
    removeBtn.addEventListener('click', () => {
        addedRepos.delete(repo.id);
        repoElement.remove();
    });
    repoElement.appendChild(name);
    repoElement.appendChild(owner);
    repoElement.appendChild(stars);
    repoElement.appendChild(removeBtn);
    repositories.appendChild(repoElement);
    input.value = '';
    autocomplete.innerHTML = '';

}