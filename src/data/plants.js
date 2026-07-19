// ============================================================
// FILE: src/data/plants.js
// ============================================================
export const plants = [
    // ===== INDOOR PLANTS (6) =====
    {
        id: 1,
        name: "Monstera Deliciosa",
        category: "Indoor Plants",
        price: 29.99,
        description: "A stunning tropical plant with large, split leaves that bring a lush, jungle vibe to any indoor space.",
        image: "https://picsum.photos/seed/monstera/300/300",
    },
    {
        id: 2,
        name: "Snake Plant",
        category: "Indoor Plants",
        price: 19.99,
        description: "A nearly indestructible plant with tall, upright leaves featuring striking variegation.",
        image: "https://picsum.photos/seed/snakeplant/300/300",
    },
    {
        id: 3,
        name: "Peace Lily",
        category: "Indoor Plants",
        price: 24.99,
        description: "An elegant plant with dark green leaves and beautiful white flowers that purify the air.",
        image: "https://picsum.photos/seed/peacelily/300/300",
    },
    {
        id: 4,
        name: "Fiddle Leaf Fig",
        category: "Indoor Plants",
        price: 34.99,
        description: "A popular statement plant with large, violin-shaped leaves that add a touch of sophistication.",
        image: "https://picsum.photos/seed/fiddleleaf/300/300",
    },
    {
        id: 5,
        name: "Pothos",
        category: "Indoor Plants",
        price: 14.99,
        description: "A trailing vine with heart-shaped leaves, perfect for hanging baskets or shelves.",
        image: "https://picsum.photos/seed/pothos/300/300",
    },
    {
        id: 6,
        name: "ZZ Plant",
        category: "Indoor Plants",
        price: 22.99,
        description: "A low-maintenance plant with glossy, dark green leaves that thrive in low light.",
        image: "https://picsum.photos/seed/zzplant/300/300",
    },

    // ===== OUTDOOR PLANTS (6) =====
    {
        id: 7,
        name: "Rose Bush",
        category: "Outdoor Plants",
        price: 24.99,
        description: "Classic, fragrant roses with beautiful blooms that add color and elegance to any garden.",
        image: "https://picsum.photos/seed/rosebush/300/300",
    },
    {
        id: 8,
        name: "Lavender",
        category: "Outdoor Plants",
        price: 14.99,
        description: "Fragrant purple flowers that attract pollinators and bring a calming scent to your outdoor space.",
        image: "https://picsum.photos/seed/lavender/300/300",
    },
    {
        id: 9,
        name: "Hydrangea",
        category: "Outdoor Plants",
        price: 29.99,
        description: "Large, showy flower clusters in shades of blue, pink, and white that bloom throughout summer.",
        image: "https://picsum.photos/seed/hydrangea/300/300",
    },
    {
        id: 10,
        name: "Gardenia",
        category: "Outdoor Plants",
        price: 19.99,
        description: "A beloved shrub with glossy leaves and intensely fragrant white flowers.",
        image: "https://picsum.photos/seed/gardenia/300/300",
    },
    {
        id: 11,
        name: "Butterfly Bush",
        category: "Outdoor Plants",
        price: 26.99,
        description: "A stunning shrub that produces fragrant flower spikes that butterflies and bees love.",
        image: "https://picsum.photos/seed/butterflybush/300/300",
    },
    {
        id: 12,
        name: "Azalea",
        category: "Outdoor Plants",
        price: 21.99,
        description: "A vibrant flowering shrub with stunning blooms in a rainbow of colors.",
        image: "https://picsum.photos/seed/azalea/300/300",
    },

    // ===== SUCCULENTS (6) =====
    {
        id: 13,
        name: "Aloe Vera",
        category: "Succulents",
        price: 12.99,
        description: "A medicinal succulent with fleshy, spiky leaves containing healing gel.",
        image: "https://picsum.photos/seed/aloevera/300/300",
    },
    {
        id: 14,
        name: "Jade Plant",
        category: "Succulents",
        price: 16.99,
        description: "A lucky plant with thick, oval-shaped leaves that bring prosperity and good fortune.",
        image: "https://picsum.photos/seed/jadeplant/300/300",
    },
    {
        id: 15,
        name: "Echeveria",
        category: "Succulents",
        price: 9.99,
        description: "A rosette-forming succulent with beautiful, fleshy leaves in a variety of colors.",
        image: "https://picsum.photos/seed/echeveria/300/300",
    },
    {
        id: 16,
        name: "String of Pearls",
        category: "Succulents",
        price: 13.99,
        description: "A unique trailing succulent with bead-like leaves that look like a string of pearls.",
        image: "https://picsum.photos/seed/stringofpearls/300/300",
    },
    {
        id: 17,
        name: "Burro's Tail",
        category: "Succulents",
        price: 11.99,
        description: "A trailing succulent with densely packed, tear-drop shaped leaves.",
        image: "https://picsum.photos/seed/burrostail/300/300",
    },
    {
        id: 18,
        name: "Haworthia",
        category: "Succulents",
        price: 10.99,
        description: "A small, compact succulent with striking white stripes on its triangular leaves.",
        image: "https://picsum.photos/seed/haworthia/300/300",
    },
];

// Helper to get categories
export const getCategories = () => {
    const categories = [...new Set(plants.map((p) => p.category))];
    return categories;
};

// Helper to get plants by category
export const getPlantsByCategory = (category) => {
    return plants.filter((p) => p.category === category);
};

// Helper to get plant by id
export const getPlantById = (id) => {
    return plants.find((p) => p.id === id);
};