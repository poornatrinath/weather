async function getWeather() {
  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("result");

  if (!city) {
    resultDiv.innerHTML = "Please enter a city name.";
    return;
  }

  const apiKey = "https://wttr.in/" + city + "?format=%C+%t";
  
  try {
    const response = await fetch(apiKey);
    const data = await response.text();
    resultDiv.innerHTML = `Weather in <b>${city}</b>: ${data}`;
  } catch (error) {
    resultDiv.innerHTML = "Error fetching weather data.";
  }
}
