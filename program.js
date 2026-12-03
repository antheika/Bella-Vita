
const foods = {
    pizza: [
        {
            name: "Маргарита",
            description: "Моцарела, томати та томатний соус",
            price: 220,
            image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
        },
        {
            name: "Пепероні",
            description: "Пепероні, сир та томатний соус",
            price: 260,
            image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600"
        },
        {
            name: "Чотири сири",
            description: "Моцарела, пармезан, дорблю та гауда",
            price: 290,
            image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
        },
        {
            name: "Гавайська",
            description: "Курка, ананас та сир",
            price: 250,
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600"
        }
    ],

    burgers: [
        {
            name: "Класичний бургер",
            description: "Яловича котлета, сир, овочі та соус",
            price: 180,
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
        },
        {
            name: "Чізбургер",
            description: "Яловичина, подвійний сир та соус",
            price: 210,
            image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600"
        },
        {
            name: "Бургер BBQ",
            description: "Котлета, бекон, сир та соус барбекю",
            price: 240,
            image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600"
        },
        {
            name: "Курячий бургер",
            description: "Куряче філе, салат та помідор",
            price: 190,
            image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600"
        }
    ],

    drinks: [
        {
            name: "Лимонад",
            description: "Лимон, м'ята та лід",
            price: 80,
            image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd?w=600"
        },
        {
            name: "Апельсиновий сік",
            description: "Свіжий натуральний сік",
            price: 90,
            image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
        },
        {
            name: "Молочний коктейль",
            description: "Ніжний ванільний коктейль",
            price: 110,
            image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
        },
        {
            name: "Кава",
            description: "Ароматна гаряча кава",
            price: 65,
            image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600"
        },
        {
            name: "Полуничний коктейль",
            description: "Солодкий полуничний коктейль",
            price: 120,
            image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600"
        }
    ]
};

function displayFoods() {
    const category = document.body.dataset.category;
    const container = document.getElementById("food-container");

    if (!category || !container) return;

    const products = foods[category];

    if (!products) {
        container.innerHTML = "<p>Меню не знайдено</p>";
        return;
    }

    container.innerHTML = products.map((food, index) => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <div class="price">${food.price} грн</div>
                <button class="add-button" onclick="addToCart('${category}', ${index})">
                    Додати до кошика
                </button>
            </div>
        </div>
    `).join("");
}

function getCart() {
    return JSON.parse(localStorage.getItem("bellaVitaCart") || "[]");
}

function addToCart(category, index) {
    const food = foods[category][index];
    const cart = getCart();
    const existing = cart.find(item => item.name === food.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    localStorage.setItem("bellaVitaCart", JSON.stringify(cart));
    updateCart();
    alert(food.name + " додано до кошика!");
}

function updateCart() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const counter = document.getElementById("cart-count");

    if (counter) counter.textContent = count;
}

function showCart() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Ваш кошик порожній!");
        return;
    }

    let message = "ВАШЕ ЗАМОВЛЕННЯ:\n\n";
    let total = 0;

    cart.forEach(item => {
        const sum = item.price * item.quantity;
        total += sum;
        message += `${item.name} — ${item.quantity} шт. — ${sum} грн\n`;
    });

    message += `\nРАЗОМ: ${total} грн`;

    if (confirm(message + "\n\nОчистити кошик?")) {
        localStorage.removeItem("bellaVitaCart");
        updateCart();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    displayFoods();
    updateCart();
});