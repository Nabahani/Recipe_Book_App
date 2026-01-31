const containerEl = document.querySelector(".container");
const API_KEY = "65a3c679c389425da0bf6773212e217f";


function displayRecipes(recipes) {
    containerEl.innerHTML = "";
    recipes.forEach(recipe => {
        const listEL = document.createElement("li");
        listEL.classList.add("recipe");

        const imageEL = document.createElement("img");
        imageEl.src = recipe.image;
        imageEL.alt = "Recipe";
        imageEL.id = "image";

        const titleEl = document.createElement("h2");
        titleEL.id = "title";
        titleEL.innerHTML = recipe.title;

        listEL.appendChild(imageEL);
        listEL.appendChild(titleEl)
        containerEl.appendChild(listEL);
    })
}

async function getData() {
    const response = await fetch(`https://api.spoonacular.com/recipes/random?number=10&apiKey=${API_KEY}`);
    const data = await response.json();

    return data.recipes;

}

async function init() {
    const recipes = await getData();
    console.log(recipes);

    displayRecipes(recipes);
}
init();