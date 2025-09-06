/*
In a module file:
Create an object storing country info with emoji and fun fact
Write a function that accepts a country string and returns the info object
Export this function

In script.js :
Import the function from the module
Write a showDestination() function that:
Reads the selected country from the dropdown
Gets the travel data
Updates the result container with emoji + fact
Register the function to the window so it works on click
*/

const countryInfo = {
  japan:
    '🇯🇵 Japan has vending machines for everything even ramen 🍜 and flowers 💐!',
  italy: '🇮🇹 Italy has over 1,500 types of pasta! 🍝',
  brazil:
    '🇧🇷 Brazil is home to the Amazon Rainforest, the largest in the world! 🌳🐒',
};

export function showDestination() {
  const select = document.getElementById('countrySelect');
  const country = select.value;
  const fact = countryInfo[country];
  document.getElementById('travelInfo').innerHTML = fact
    ? `Fun Fact: ${fact}`
    : '';
}
window.showDestination = showDestination;
