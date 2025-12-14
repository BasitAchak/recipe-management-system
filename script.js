// Get DOM elements
const recipeForm = document.getElementById('recipeForm');
const recipeList = document.getElementById('recipeList');
const searchInput = document.getElementById('searchInput');

let recipes = JSON.parse(localStorage.getItem('recipes')) || [];

// Function to display recipes
function displayRecipes(list) {
    recipeList.innerHTML = '';
    if (list.length === 0) {
        recipeList.innerHTML = '<p>No recipes found.</p>';
        return;
    }

    list.forEach((recipe, index) => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';

        const img = document.createElement('img');
        img.src = recipe.image || 'https://via.placeholder.com/120';
        recipeCard.appendChild(img);

        const details = document.createElement('div');
        details.className = 'recipe-details';
        details.innerHTML = `
            <h3>${recipe.title}</h3>
            <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
            <p><strong>Instructions:</strong> ${recipe.instructions}</p>
        `;
        recipeCard.appendChild(details);

        const actions = document.createElement('div');
        actions.className = 'recipe-actions';
        actions.innerHTML = `
            <button class="edit" onclick="editRecipe(${index})">Edit</button>
            <button class="delete" onclick="deleteRecipe(${index})">Delete</button>
        `;
        recipeCard.appendChild(actions);

        recipeList.appendChild(recipeCard);
    });
}

// Add or update recipe
recipeForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const ingredients = document.getElementById('ingredients').value.trim();
    const instructions = document.getElementById('instructions').value.trim();
    const image = document.getElementById('image').value.trim();
    const recipeId = document.getElementById('recipeId').value;

    if (!title || !ingredients || !instructions) {
        alert('Please fill in all required fields.');
        return;
    }

    const newRecipe = { title, ingredients, instructions, image };

    if (recipeId === '') {
        recipes.push(newRecipe); // Add new recipe
    } else {
        recipes[recipeId] = newRecipe; // Update existing recipe
    }

    localStorage.setItem('recipes', JSON.stringify(recipes));
    recipeForm.reset();
    document.getElementById('recipeId').value = '';
    displayRecipes(recipes);
});

// Edit recipe
function editRecipe(index) {
    const recipe = recipes[index];
    document.getElementById('title').value = recipe.title;
    document.getElementById('ingredients').value = recipe.ingredients;
    document.getElementById('instructions').value = recipe.instructions;
    document.getElementById('image').value = recipe.image;
    document.getElementById('recipeId').value = index;
}

// Delete recipe
function deleteRecipe(index) {
    if (confirm('Are you sure you want to delete this recipe?')) {
        recipes.splice(index, 1);
        localStorage.setItem('recipes', JSON.stringify(recipes));
        displayRecipes(recipes);
    }
}

// Search recipes
searchInput.addEventListener('input', function () {
    const term = searchInput.value.toLowerCase();
    const filtered = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(term) ||
        recipe.ingredients.toLowerCase().includes(term)
    );
    displayRecipes(filtered);
});

// Initial display
displayRecipes(recipes);
