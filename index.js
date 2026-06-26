const apiKey = "21f48c3cbb68f45808bbfb85c246238d";
const url =`https://api.openweathermap.org/data/2.5/weather?q=`;
const temp = document.getElementById('temp');
const place = document.getElementById('placeName');
const humid = document.getElementById('humidity');
const wind = document.getElementById('windSpeed');
const input = document.getElementById('cityInput');
const search = document.getElementById('btn');
const pic  = document.getElementById('showimg');


const fetchData = async (city) => {
	const response = await fetch(`${url} + ${city} + &appid=${apiKey}`);
	const data = await response.json();
	console.log(data);
	temp.innerHTML = Math.round((data.main.temp)-273.15);
	place.innerHTML = data.name;
	humid.innerHTML = data.main.humidity;
	wind.innerHTML = Math.round(data.wind.speed);

	if(data.weather[0].main == "Clouds"){
		pic.src = "clouds.png"
	}

	else if(data.weather[0].main == "Clear"){
		pic.src = "clear.png"
	}

	else if(data.weather[0].main == "Rain"){
		pic.src = "rain.png"
	}

	else if(data.weather[0].main == "Drizzle"){
		pic.src = "drizzle.png"
	}

	else if(data.weather[0].main == "Mist"){
		pic.src = "mist.png"
	}
 }
fetchData();

search.addEventListener('click', () =>{
	fetchData(input.value);
 });

