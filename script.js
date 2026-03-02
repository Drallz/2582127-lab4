let input = document.getElementById('country-input');
let searchBtn = document.getElementById('search-btn');
let spinner = document.getElementById('loading-spinner');
let errorMessage = document.getElementById('error-message');

let submitContent = () => {

    let countryName = input.value.trim();

    if (!countryName) {
        errorMessage.textContent = "Please enter a country name.";
        return;
    }

    // Clear previous content
    document.getElementById('country-info').innerHTML = '';
    document.getElementById('bordering-countries').innerHTML = '';
    errorMessage.textContent = '';

    // Show spinner
    spinner.classList.remove('hidden');

    fetch(`https://restcountries.com/v3.1/name/${countryName}`)
        .then((res) => {
            if (!res.ok) {
                throw new Error('Country not found');
            }
            return res.json();
        })
        .then((data) => {

            let country = data[0];

            let country_info = `
                <h2>${country.name.common}</h2>
                <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
                <p><strong>Region:</strong> ${country.region}</p>
                <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                <img src="${country.flags.png}" alt="Flag of ${country.name.common}">
            `;

            document.getElementById('country-info').innerHTML = country_info;

            // Handle bordering countries
            let borderCountryCodes = country.borders;

            if (!borderCountryCodes) {
                document.getElementById('bordering-countries').innerHTML =
                    "<p>This country has no bordering countries.</p>";
                return;
            }

            for (let i = 0; i < borderCountryCodes.length; i++) {

                let code = borderCountryCodes[i];

                fetch(`https://restcountries.com/v3.1/alpha/${code}`)
                    .then((res) => res.json())
                    .then((data) => {

                        let borderCountry = data[0];

                        let bordering_countries = ` 
                            <div>
                                <p>${borderCountry.name.common}</p>
                                <img src="${borderCountry.flags.png}" 
                                     alt="Flag of ${borderCountry.name.common}">
                            </div>
                        `;

                        document.getElementById('bordering-countries').innerHTML += bordering_countries;
                    })
                    .catch((err) => {
                        console.error('Error fetching bordering country data:', err);
                    });
            }

        })
        .catch((err) => {
            errorMessage.textContent =
                "Country not found. Please check the spelling.";
        })
        .finally(() => {
            // Hide spinner
            spinner.classList.add('hidden');
        });
};

// Button click
searchBtn.addEventListener('click', submitContent);

// Enter key support
input.addEventListener('keypress', function (e) {
    if (e.key === "Enter") {
        submitContent();
    }
});