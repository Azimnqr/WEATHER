let searchInput = document.querySelector('input')
let searchBtn = document.querySelector('button')

async function clickSearch() {
    let city = searchInput.value  //инпутта жазылган значения(шаардын аты)
    if (!city) {
        alert('Введите название города')
    }
    else {
        let weatherData = await renderFetch(city)
        renderCard(weatherData)
        searchInput.value = ''
    }
}
searchBtn.addEventListener('click', clickSearch)
