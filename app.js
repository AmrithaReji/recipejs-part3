(() => {
  const recipes = [
    {
      name: "Pancakes",
      difficulty: "easy",
      time: 15,
      ingredients: ["Flour", "Milk", "Eggs", "Sugar"],
      steps: [
        "Mix ingredients",
        "Heat pan",
        "Pour batter",
        "Flip and cook"
      ]
    },
    {
      name: "Veg Sandwich",
      difficulty: "easy",
      time: 10,
      ingredients: ["Bread", "Tomato", "Cucumber", "Butter"],
      steps: [
        "Chop vegetables",
        "Butter bread",
        "Assemble sandwich"
      ]
    },
    {
      name: "Pasta",
      difficulty: "medium",
      time: 30,
      ingredients: ["Pasta", "Garlic", "Sauce"],
      steps: [
        "Boil pasta",
        {
          step: "Prepare sauce",
          subSteps: [
            "Heat oil",
            "Add garlic",
            "Add sauce"
          ]
        },
        "Mix pasta and sauce"
      ]
    },
    {
      name: "Fried Rice",
      difficulty: "medium",
      time: 25,
      ingredients: ["Rice", "Vegetables", "Soy sauce"],
      steps: [
        "Cook rice",
        {
          step: "Stir fry",
          subSteps: [
            "Heat pan",
            "Add vegetables",
            "Add rice and sauce"
          ]
        }
      ]
    },
    {
      name: "Biryani",
      difficulty: "hard",
      time: 60,
      ingredients: ["Rice", "Spices", "Vegetables"],
      steps: [
        {
          step: "Prepare base",
          subSteps: [
            "Cook vegetables",
            "Add spices"
          ]
        },
        {
          step: "Layering",
          subSteps: [
            "Add rice",
            "Add vegetables",
            "Repeat layers"
          ]
        },
        "Dum cook"
      ]
    },
    {
      name: "Maggi",
      difficulty: "easy",
      time: 5,
      ingredients: ["Noodles", "Water", "Masala"],
      steps: [
        "Boil water",
        "Add noodles",
        "Add masala",
        "Cook 2 minutes"
      ]
    }
  ];

  let currentRecipes = [...recipes];
  const container = document.getElementById("recipe-container");

  // 🔁 RECURSION
  function renderSteps(steps) {
    let html = "<ul>";
    steps.forEach(step => {
      if (typeof step === "string") {
        html += <li>${step}</li>;
      } else {
        html += <li>${step.step};
        html += renderSteps(step.subSteps);
        html += </li>;
      }
    });
    html += "</ul>";
    return html;
  }

  function renderRecipes(list) {
    container.innerHTML = "";

    list.forEach(recipe => {
      const card = document.createElement("div");
      card.className = "recipe-card";

      card.innerHTML = `
        <h3>${recipe.name}</h3>
        <p>Difficulty: ${recipe.difficulty}</p>
        <p>Time: ${recipe.time} min</p>

        <button class="ingredients-btn">Show Ingredients</button>
        <div class="ingredients hidden">
          <ul>${recipe.ingredients.map(i => <li>${i}</li>).join("")}</ul>
        </div>

        <button class="steps-btn">Show Steps</button>
        <div class="steps hidden">
          ${renderSteps(recipe.steps)}
        </div>
      `;

      container.appendChild(card);
    });
  }

  // 🧠 EVENT DELEGATION
  container.addEventListener("click", e => {
    if (e.target.classList.contains("ingredients-btn")) {
      const div = e.target.nextElementSibling;
      div.classList.toggle("hidden");
      e.target.textContent = div.classList.contains("hidden")
        ? "Show Ingredients"
        : "Hide Ingredients";
    }

    if (e.target.classList.contains("steps-btn")) {
      const div = e.target.nextElementSibling;
      div.classList.toggle("hidden");
      e.target.textContent = div.classList.contains("hidden")
        ? "Show Steps"
        : "Hide Steps";
    }
  });

  document.querySelector(".filter-buttons").addEventListener("click", e => {
    const filter = e.target.dataset.filter;
    if (!filter) return;

    if (filter === "all") currentRecipes = [...recipes];
    else if (filter === "quick") currentRecipes = recipes.filter(r => r.time < 30);
    else currentRecipes = recipes.filter(r => r.difficulty === filter);

    renderRecipes(currentRecipes);
  });

  document.querySelector(".sort-buttons").addEventListener("click", e => {
    const sort = e.target.dataset.sort;
    if (!sort) return;

    const sorted = [...currentRecipes];
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "time") sorted.sort((a, b) => a.time - b.time);

    renderRecipes(sorted);
  });

  renderRecipes(currentRecipes);
})();