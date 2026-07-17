const beerDatabase = [
    { name: "Hop Horizon", abv: "6.5%", state: "CA", style: "IPA", available: true },
    { name: "Crimson Orchard", abv: "4.5%", state: "OR", style: "Cider", available: true },
    { name: "Midnight Stout", abv: "8.0%", state: "NY", style: "Stout", available: false },
    { name: "Sunburst Witbier", abv: "5.0%", state: "CO", style: "Wheat Beer", available: true },
    { name: "Pacific Lager", abv: "4.2%", state: "WA", style: "Lager", available: true }
];

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const searchInput = document.getElementById('searchInput');
    const errorFeedback = document.getElementById('errorFeedback');
    const btnSpinner = document.getElementById('btnSpinner');
    const resultDisplay = document.getElementById('resultDisplay');
    const query = searchInput.value.trim().toLowerCase();

    errorFeedback.textContent = "";
    searchInput.removeAttribute('aria-invalid');

    if (!query) {
        errorFeedback.textContent = "Please enter a search term.";
        searchInput.setAttribute('aria-invalid', 'true');
        return;
    }

    btnSpinner.classList.add('loading');

    setTimeout(() => {
        btnSpinner.classList.remove('loading');

        const filteredBeers = beerDatabase.filter(beer => 
            beer.name.toLowerCase().includes(query) ||
            beer.abv.toLowerCase().includes(query) ||
            beer.state.toLowerCase().includes(query) ||
            beer.style.toLowerCase().includes(query)
        );

        if (filteredBeers.length > 0) {
            resultDisplay.innerHTML = filteredBeers.map((beer, index) => `
                <div class="beer-card" style="animation-delay: ${index * 0.1}s">
                    <h3>${beer.name}</h3>
                    <p><strong>Style:</strong> ${beer.style} &nbsp;|&nbsp; <strong>ABV:</strong> ${beer.abv}</p>
                    <p><strong>Origin:</strong> ${beer.state}</p>
                    <p>
                        <span class="status-badge ${beer.available ? 'on-tap' : 'kicked'}">
                            ${beer.available ? 'On Tap' : 'Kicked'}
                        </span>
                    </p>
                </div>
            `).join('');
        } else {
            resultDisplay.innerHTML = `
                <div class="tap-card-placeholder">
                    <span class="line-block">No beers found matching that name,</span>
                    <span class="line-block">ABV,</span>
                    <span class="line-block">state,</span>
                    <span class="line-block">style,</span>
                    <span class="line-block">or availability status.</span>
                </div>
            `;
        }
    }, 400);
});
