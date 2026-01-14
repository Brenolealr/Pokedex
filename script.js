document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const nome = card.querySelector('h1').innerText;
        alert("Acessando Pokédex..." + nome + "registrado!");
    });
});