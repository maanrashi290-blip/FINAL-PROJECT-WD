
// =====================================
// TEMPTATIONS - JAVASCRIPT
// =====================================


// MENU ITEMS

const menuCategories = [
    {
        name: "Winter's Specials",
        subtitle: "A little warmth in every bite",
        items: [
            
                {
    name: "Gajar Halwa",
    price: 110,
    image: "gajarhalwa.jpg.jpg",
    description: "A classic winter delight made with carrots and rich, comforting flavours."
},
            {
                name: "Moong Dal Halwa",
                price: 120,
                image: "moongdalhalwa.jpg.jpg",
                description: "Traditional golden halwa with a rich, melt-in-your-mouth texture."
            },
            {
                name: "Soan Halwa",
                price: 130,
                image: "soanhalwa.jpg.jpg",
                description: "A delicious traditional sweet with a rich and distinctive flavour."
            },
            {
                name: "Till Laddu",
                price: 235,
                image: "tillladdu.jpg.jpg",
                description: "Crunchy sesame delights with a lovely traditional sweetness."
            }
        ]
    },

    {
        name: "Snacks",
        subtitle: "Perfect for your savoury cravings",
        items: [
            {
                name: "Aloo Tikki",
                price: 119,
                image: "alootikki.png",
                description: "Crispy golden potato patties, packed with delicious Indian flavours."
            },
            {
                name: "Chole Bhature",
                price: 145,
                image: "cholebature.jpg.jpg",
                description: "Fluffy bhature served with flavourful, spicy chickpea curry."
            },
            {
                name: "Dahi Bhalla",
                price: 115,
                image: "dahibhalla.jpg.jpg",
                description: "Soft lentil dumplings topped with creamy yoghurt and chutneys."
            },
            {
                name: "Raj Kachori",
                price: 129,
                image: "rajkachori.jpg.jpg",
                description: "A crunchy, flavour-filled treat with delightful sweet and tangy toppings."
            },
            {
                name: "Samosa",
                price: 28,
                image: "samosa.jpg.jpg",
                description: "A crispy, golden pastry filled with a delicious spiced potato mixture. Per piece."
            },
            {
                name: "Paneer Pakoda",
                price: 79,
                image: "paneerpakoda.jpg.jpg",
                description: "Soft paneer coated in a crispy, flavourful batter. Two pieces."
            }
        ]
    },

    {
        name: "Cheesecakes",
        subtitle: "Creamy indulgence for every occasion",
        items: [
            {
                name: "Baked Biscoff Cheesecake",
                price: 1200,
                image: "biscoffcheesecake.jpg.jpg",
                description: "A rich baked cheesecake with the irresistible flavour of Biscoff."
            },
            {
                name: "Baked Blueberry Cheesecake",
                price: 1010,
                image: "blueberrycheesecake.jpg.jpg",
                description: "Creamy baked cheesecake paired with delicious blueberry flavour."
            }
        ]
    },

    {
        name: "Gourmet Cakes",
        subtitle: "Made for your sweetest celebrations",
        items: [
            {
                name: "Oreo Cake",
                price: 669,
                image: "oreocake.jpg.jpg",
                description: "A delightful chocolate cake with the much-loved Oreo flavour."
            },
            {
                name: "Red Velvet Cake",
                price: 739,
                image: "redvelvetcake.jpg.jpg",
                description: "A beautiful red velvet creation with a smooth, creamy finish."
            },
            {
                name: "Walnut Truffle",
                price: 739,
                image: "walnuttruffle.jpg.jpg",
                description: "Rich chocolate truffle goodness with the crunch of walnuts."
            },
            {
                name: "Blueberry Cake",
                price: 669,
                image: "cake.png",
                description: "A soft and delightful cake with refreshing blueberry flavours."
            }
        ]
    }
];


// CREATE MENU CARDS

const menuContainer = document.getElementById("menuContainer");

menuCategories.forEach((category, categoryIndex) => {

    const categorySection = document.createElement("div");
    categorySection.className = "menu-category";

    categorySection.innerHTML = `
        <div class="category-heading">
            <h3>${category.name}</h3>
            <span>${category.subtitle}</span>
        </div>

        <div class="product-grid">
            ${category.items.map((item, itemIndex) => `
                <div class="product-card">

                    <div class="product-image">
                    <img src="images/${item.image}" alt="${item.name}">
                  
           
                    </div>

                    <div class="product-info">
                        <h4>${item.name}</h4>
                        <p>${item.description}</p>
                        <div class="price">₹${item.price}</div>
                    </div>

                </div>
            `).join("")}
        </div>
    `;

    menuContainer.appendChild(categorySection);
});


// BESTSELLERS

const bestSellers = [
    {
        name: "Rasmalai Cake",
        price: 669,
        image: "rasmalaicake.jpg.jpg",
        description: "A delightful fusion of soft cake and the classic taste of rasmalai."
    },
    {
        name: "Kesar Pista Cake",
        price: 669,
        image: "kesarpista.jpg.jpg",
        description: "A royal combination of saffron and pistachio in every bite."
    },
    {
        name: "Chocolate Fantasy Pastry",
        price: 125,
        image: "fantasypastry.jpg.jpg",
        description: "A dreamy chocolate treat for every chocolate lover."
    },
    {
        name: "Chocolate Truffle Pastry",
        price: 69,
        image: "trufflepastry.jpg.jpg",
        description: "A deliciously rich pastry with smooth chocolate truffle flavour."
    },
    {
        name: "Black Forest Pastry",
        price: 85,
        image: "blackforestpastry.jpg.jpg",
        description: "A classic favourite with chocolate, cream and cherry-inspired flavours."
    },
    {
        name: "Pyramid Pastry",
        price: 145,
        image: "pyramid.jpg.jpg",
        description: "An eye-catching pastry made for a special sweet moment."
    },
    {
        name: "Chocolate Truffle Pudding",
        price: 119,
        image: "pudding.jpg.jpg",
        description: "A smooth and indulgent chocolate dessert."
    },
    {
        name: "Kunafa Slice Cake",
        price: 215,
        image: "kunafacake.jpg.jpg",
        description: "A tempting combination inspired by the flavours of kunafa."
    },
    {
        name: "Apple Pie",
        price: 139,
        image: "applepie.jpg.jpg",
        description: "A comforting pastry treat with a lovely apple filling."
    },
    {
        name: "Chocolate Lava Cake",
        price: 109,
        image: "chocolava.jpg.jpg",
        description: "A rich chocolate cake with a delicious molten centre."
    }
];


// DISPLAY BESTSELLERS

const bestsellerContainer = document.getElementById("bestsellerContainer");

bestSellers.forEach((item) => {

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image">
        <img src="images/${item.image}" alt="${item.name}">
        
        </div>

        <div class="product-info">
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <div class="price">₹${item.price}</div>
            <small style="color: #26733d; font-size: 11px;">
                ✓ Eggless & Vegetarian
            </small>
        </div>
    `;

    bestsellerContainer.appendChild(card);
});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});
