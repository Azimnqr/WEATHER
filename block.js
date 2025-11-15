let weatherApp = document.querySelector('.weather-app')

function renderCard(data) {
    weatherApp.innerHTML = ''
    let weatherCard = document.createElement('div')
    weatherCard.classList.add('weather-card')

    let info = document.createElement('div')
    info.classList.add('info')

    let weatherIcon = document.createElement('div')
    weatherIcon.classList.add('weather-icon')

    let temp = Math.round( data.main.temp )
    let iconSrc = gradusIcon(temp)
    weatherIcon.innerHTML = `<img src='${iconSrc}'>`


    let h2 = `<h2> ${data.name} </h2>`
    let p1 = `<p class="temperatura"> ${temp} °C</p>`
    let p2 = `<p class="description">${data.weather[0].description}</p>`
    let p3 = `<p class="speed">${data.wind.speed}</p>`

    info.innerHTML = h2 + p1 + p2 + p3
    weatherCard.append(info,weatherIcon)
    weatherApp.append(weatherCard)
}