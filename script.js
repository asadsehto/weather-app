const api = "";
const card = document.getElementById("card");
const city = document.getElementById("city").value;
const cityheading = document.getElementById("cityheading");
const tempheading = document.getElementById("tempheading");
const humidit = document.getElementById("humidity");
const sky = document.getElementById("sky");
 const edis = document.createElement("p");

async function getweather(city){
  card.innerHTML = ""; 
  card.style.display = "flex";
    if(!city){
        
    card.style.display = "flex";   
     edis.classList.add("eror");
     edis.textContent = "please enter a city";
     card.append(edis);}
  
     else{
  
try {       
  const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}&units=metric`;
  console.log(apiurl);

  const response = await fetch(apiurl);
  const data = await response.json();

  if (response.ok) {
    display(data);
  } else {
    throw new Error("Error fetching info");
  }

} catch (error) {
  console.error(error);
}


  }}

function display(main){
  
          
card.style.display = "flex";
       
const {name:city , main:{temp , humidity}, weather:[{description}]  } = main;
console.log(city,humidity,temp);

  card.innerHTML = `
    <h1 id="cityheading">${city}</h1>
    <h3 id="tempheading">${temp}℃</h3>
    <h3 id="humidity">Humidity: ${humidity}</h3>
    <h3 id="sky">${description}</h3>
  `;
}








