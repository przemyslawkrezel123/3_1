    const input = document.getElementById("capitalInput");
    const button = document.getElementById("searchBtn");
    const tableBody = document.getElementById("resultsBody");
    const errorBox = document.getElementById("error");
    const statusInfo = document.getElementById("status");

    button.addEventListener("click", () => {
      const capital = input.value.trim();
      if (!capital) {
        errorBox.textContent = "Podaj nazwę stolicy.";
        errorBox.style.display = "block";
        return;
      }
      searchCountry(capital);
    });

    input.addEventListener("keydown", e => {
      if (e.key === "Enter") button.click();
    });

    async function searchCountry(capital) {
      errorBox.style.display = "none";
      tableBody.innerHTML = `<tr><td colspan="5">Wczytywanie danych</td></tr>`;
      statusInfo.textContent = `zapytanie: https://restcountries.com/v3.1/capital/${capital}`;

      try {
        const res = await fetch(`https://restcountries.com/v3.1/capital/${capital}`);
        if (!res.ok) throw new Error("Nie znaleziono kraju");
        const data = await res.json();

        tableBody.innerHTML = "";
        data.forEach(country => {
          const name = country.name?.common || "-";
          const capital = country.capital ? country.capital[0] : "-";
          const population = country.population?.toLocaleString() || "-";
          const region = country.region || "-";
          const subregion = country.subregion || "-";

          const row = `<tr>
            <td>${name}</td>
            <td>${capital}</td>
            <td>${population}</td>
            <td>${region}</td>
            <td>${subregion}</td>
          </tr>`;
          tableBody.innerHTML += row;
        });
      } catch (err) {
        tableBody.innerHTML = `<tr><td colspan="5">Błąd: ${err.message}</td></tr>`;
      }
    }
