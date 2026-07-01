/**
 * Master Brand Integrated Dataset Array
 * Contains cell-for-cell correct text from the "your kitchen co." source schedule document.
 */
const fullMenuDataset = [
    // ==========================================
    // 📅 WEEK 1 ROTATING CULINARY CYCLE ENTRIES
    // ==========================================
    { id: "cy1-mm-mon", name: "BBQ Quarter Chicken", day: "Monday", week: 1, category: "cycle-main", isDualPrice: false, priceStd: 95, desc: "Quarter Chicken basted in our home made BBQ sauce served with Middle Eastern Potato Wedges and Ginger infused Carrots and Broccoli", emoji: "🍗" },
    { id: "cy1-mm-tue", name: "Italian Beef Meatballs", day: "Tuesday", week: 1, category: "cycle-main", isDualPrice: false, priceStd: 110, desc: "Beef Meatballs in a Rich Tomato, Basil and Garlic sauce served on a bed of Penne Pasta accompanied by a side of Sage Green Beans", emoji: "🍝" },
    { id: "cy1-mm-wed", name: "Oven Roasted Chicken", day: "Wednesday", week: 1, category: "cycle-main", isDualPrice: false, priceStd: 95, desc: "Oven Roasted Chicken served with Roast Potatoes and Cauliflower Cheese Sauce", emoji: "🍗" },
    { id: "cy1-mm-thu", name: "Persian Beef Stew", day: "Thursday", week: 1, category: "cycle-main", isDualPrice: false, priceStd: 120, desc: "Persian Beef Stew served with Pap and Spicy Spinach", emoji: "🍲" },
    { id: "cy1-mm-fri", name: "Korean Chicken Burger", day: "Friday", week: 1, category: "cycle-main", isDualPrice: false, priceStd: 90, desc: "Korean Chicken Burger served with Potato Wedges and Cucumber Salad", emoji: "🍔" },

    { id: "cy1-vg-mon", name: "Lentil & Baby Marrow Fritters", day: "Monday", week: 1, category: "cycle-veg", isDualPrice: false, priceStd: 85, desc: "Lentils, Baby Marrow and Cauliflower Fritters served with Mash Potato and Tomato Chantey", emoji: "🧆" },
    { id: "cy1-vg-tue", name: "Tomato Basil Penne", day: "Tuesday", week: 1, category: "cycle-veg", isDualPrice: false, priceStd: 85, desc: "Penne Pasta tossed in a Rich Tomato, Basil and Garlic sauce. Topped with Danish Feta and Parmesan Crumb", emoji: "🍝" },
    { id: "cy1-vg-wed", name: "Creamy Cheese Vegetable Bake", day: "Wednesday", week: 1, category: "cycle-veg", isDualPrice: false, priceStd: 85, desc: "Creamy Cheese Seasonal Vegetable Bake", emoji: "🥦" },
    { id: "cy1-vg-thu", name: "Persian Vegetable & Bean Stew", day: "Thursday", week: 1, category: "cycle-veg", isDualPrice: false, priceStd: 85, desc: "Persian Vegetable and Bean Stew served with Mash Potato", emoji: "🍲" },
    { id: "cy1-vg-fri", name: "Korean Haloumi & Aubergine Burger", day: "Friday", week: 1, category: "cycle-veg", isDualPrice: false, priceStd: 95, desc: "Korean inspired Haloumi and Aubergine Burger served with Potato Wedges and Cucumber Salad", emoji: "🍔" },

    { id: "cy1-hl-mon", name: "Saucy BBQ Chicken Strips", day: "Monday", week: 1, category: "cycle-healthy", isDualPrice: false, priceStd: 90, desc: "Saucy BBQ Chicken Fillet Strips on Bulgur Wheat, Vegetables and Herb Salad", emoji: "🥗" },
    { id: "cy1-hl-tue", name: "Beef Shish Kebab", day: "Tuesday", week: 1, category: "cycle-healthy", isDualPrice: false, priceStd: 115, desc: "Beef Shish Kebab accompanied by Chimichurri sauce served with Savoury Brown Rice and Steamed Vegetables drizzled with a Ginger Garlic Dressing", emoji: "🍢" },
    { id: "cy1-hl-wed", name: "Healthy Beef & Lentil Wrap", day: "Wednesday", week: 1, category: "cycle-healthy", isDualPrice: false, priceStd: 85, desc: "Beef Wrap with Chickpeas, Lentils, Beetroot, Butternut and salad", emoji: "🌯" },
    { id: "cy1-hl-thu", name: "Cajun Chicken Quinoa Salad", day: "Thursday", week: 1, category: "cycle-healthy", isDualPrice: false, priceStd: 90, desc: "Cajun chicken Salad with Quinoa and Roasted Vegetables", emoji: "🥗" },
    { id: "cy1-hl-fri", name: "Korean Flame Grilled Chicken Quarters", day: "Friday", week: 1, category: "cycle-healthy", isDualPrice: false, priceStd: 110, desc: "Flame Grilled Korean Chicken Quarters served with Roasted Aubergine Wedges and Spiced Green Salad", emoji: "🍗" },

    { id: "cy1-cr-mon", name: "Bombay Beef Curry", day: "Monday", week: 1, category: "cycle-curry", isDualPrice: false, priceStd: 115, desc: "Bombay Beef curry served with Basmati Rice served with Sambals", emoji: "🍛" },
    { id: "cy1-cr-tue", name: "South India Chicken Curry", day: "Tuesday", week: 1, category: "cycle-curry", isDualPrice: false, priceStd: 105, desc: "South India Chicken Curry served with Basmati Rice", emoji: "🍛" },
    { id: "cy1-cr-wed", name: "Lamb Rogan Josh", day: "Wednesday", week: 1, category: "cycle-curry", isDualPrice: false, priceStd: 135, desc: "Lamb Rogan Josh served with Basmati Rice", emoji: "🍛" },
    { id: "cy1-cr-thu", name: "Thai Red Chicken Curry", day: "Thursday", week: 1, category: "cycle-curry", isDualPrice: false, priceStd: 105, desc: "Thai Red Chicken Curry and Vegetables served with Jasmin Rice", emoji: "🍛" },
    { id: "cy1-cr-fri", name: "Massaman Mince Curry", day: "Friday", week: 1, category: "cycle-curry", isDualPrice: false, priceStd: 95, desc: "Massaman Mince Curry served with Jasmin Rice and topped with a Fried Egg", emoji: "🍛" },

    { id: "cy1-sd-mon", name: "Roasted Beef Baguette", day: "Monday", week: 1, category: "cycle-sandwich", isDualPrice: false, priceStd: 85, desc: "Roasted Beef Baguette topped with mustard, Gherkins and Rocket", emoji: "🥖" },
    { id: "cy1-sd-tue", name: "Chicken Thigh & Hummus Panini", day: "Tuesday", week: 1, category: "cycle-sandwich", isDualPrice: false, priceStd: 80, desc: "Panini Filled with Debonted Grilled Chicken Thighs, Hummus and Salad", emoji: "🥪" },
    { id: "cy1-sd-wed", name: "Meatball & Mozzarella Paninni", day: "Wednesday", week: 1, category: "cycle-sandwich", isDualPrice: false, priceStd: 85, desc: "Paninni filled with Meatballs, Napolitana sauce and Mozzarella", emoji: "🥪" },
    { id: "cy1-sd-thu", name: "Vietnamese Chicken Baguette", day: "Thursday", week: 1, category: "cycle-sandwich", isDualPrice: false, priceStd: 85, desc: "Amazing Vietnamese Chicken, Herbs and Vegetable Baguette", emoji: "🥖" },
    { id: "cy1-sd-fri", name: "Gourmet Beef Shwarma", day: "Friday", week: 1, category: "cycle-sandwich", isDualPrice: false, priceStd: 90, desc: "Beef Shwarma with all the trimmings", emoji: "🌯" },

    // ==========================================
    // 📅 WEEK 2 ROTATING CULINARY CYCLE ENTRIES
    // ==========================================
    { id: "cy2-mm-mon", name: "Slow Roasted Beef Brisket", day: "Monday", week: 2, category: "cycle-main", isDualPrice: false, priceStd: 125, desc: "Tender beef brisket served with crisp roast potatoes, glazed sweet carrots, and a rich rosemary jus reduction.", emoji: "🥩" },
    { id: "cy2-mm-tue", name: "Traditional Chicken Pie", day: "Tuesday", week: 2, category: "cycle-main", isDualPrice: false, priceStd: 95, desc: "Creamy shredded chicken and mushroom filling enclosed in a golden flaky puff pastry shell, served with garden peas.", emoji: "🥧" },
    { id: "cy2-mm-wed", name: "Cape Malay Bobotie", day: "Wednesday", week: 2, category: "cycle-main", isDualPrice: false, priceStd: 105, desc: "A true South African classic: spiced minced meat baked with an egg-based topping, served with yellow rice and raisins.", emoji: "🍛" },
    { id: "cy2-mm-thu", name: "Grilled Pork Chops", day: "Thursday", week: 2, category: "cycle-main", isDualPrice: false, priceStd: 115, desc: "Flame-grilled succulent loin chops paired with hot pap, chakalaka gravy, and seasoned steamed spinach.", emoji: "🥩" },
    { id: "cy2-mm-fri", name: "Crispy Hake & Chips", day: "Friday", week: 2, category: "cycle-main", isDualPrice: false, priceStd: 95, desc: "Deep-fried beer-battered hake fillet served alongside rustic potato wedges and a zesty house tartar sauce.", emoji: "🐟" },

    { id: "cy2-vg-mon", name: "Vegetarian Cottage Pie", day: "Monday", week: 2, category: "cycle-veg", isDualPrice: false, priceStd: 85, desc: "Savoury lentil and mixed vegetable base covered under a thick layer of creamy mashed potato scoring.", emoji: "🥧" },
    { id: "cy2-vg-tue", name: "Spinach & Feta Cannelloni", day: "Tuesday", week: 2, category: "cycle-veg", isDualPrice: false, priceStd: 90, desc: "Pasta tubes stuffed with rich spinach and Danish feta, baked inside a smooth Napolitana and Béchamel blend.", emoji: "🍝" },
    { id: "cy2-vg-wed", name: "Butternut & Chickpea Curry", day: "Wednesday", week: 2, category: "cycle-veg", isDualPrice: false, priceStd: 85, desc: "Mild, fragrant Cape Malay spiced curry containing diced butternut and chickpeas, served with jasmine rice.", emoji: "🍛" },
    { id: "cy2-vg-thu", name: "Vegetarian Grilled Wrap", day: "Thursday", week: 2, category: "cycle-veg", isDualPrice: false, priceStd: 80, desc: "Toasted flour tortilla packed with grilled halloumi, mixed peppers, black beans, and an avocado salsa spread.", emoji: "🌯" },
    { id: "cy2-vg-fri", name: "Mushroom Veggie Burger", day: "Friday", week: 2, category: "cycle-veg", isDualPrice: false, priceStd: 90, desc: "Thick pan-seared brown mushroom patty topped with melted cheddar, fresh tomatoes, and red onion crisps.", emoji: "🍔" },

    // ==========================================
    // 🍽️ PERMANENT À LA CARTE STANDARD KITCHEN ENTRIES
    // ==========================================
    { id: "std-sl-tuna", name: "Tuna Salad", category: "std-salad", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Lettuce / Green Beans / Tomato / Cucumber / Boiled Baby Potato / Olives / Boiled egg / French dressing", emoji: "🥗" },
    { id: "std-sl-butternut", name: "Roasted Butternut Salad", category: "std-salad", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Roasted Butternut / Danish Feta Cheese / Sundry Tomato / Roasted Cashew Nuts / Rocket / Quinoa Sprinkles / Basil / Maple Dressing", emoji: "🥗" },
    { id: "std-sl-chop", name: "Grilled Chicken or Halloumi Chop Salad", category: "std-salad", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Green and Red Cabbage / Roasted Cherry Tomato / Cucumber / Green Beans / Sweet Corn / Danish Feta Cheese / Chickpeas / Creamy Dressing", emoji: "🥗" },
    { id: "std-sl-beef", name: "Thai Beef Noodle Salad", category: "std-salad", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Marinated Pan-Fried Beef / Rice Noodles / Stir-fried Vegetables / Basil / Coriander / Sweet Soy Ginger Dressing", emoji: "🥗" },
    { id: "std-sl-cajun", name: "Cajun Chicken & Brown Rice Salad", category: "std-salad", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Cherry tomatoes / Cucumber / Lettuce / Chopped Herbs / White Beans / Parsley Lemon Dressing", emoji: "🥗" },
    { id: "std-sl-couscous", name: "Roasted Veg and Couscous Salad", category: "std-salad", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Roasted Seasonal Vegetables / Wholewheat Couscous / Robiota Cheese / Orange Honey Balsamic Dressing", emoji: "🥗" },

    { id: "std-pk-salmon", name: "Salmon Poke Bowl", category: "std-poke", isDualPrice: true, priceStd: 140, priceLrg: 280, desc: "Japanese Rice / Raw Salmon / Edamame Beans / Shredded Cabbage / Julienne Carrots / Cucumber / Green Beans / Cherry Tomatoes / Spring Onion / Sweet Wasabi Dressing", emoji: "🍲" },
    { id: "std-pk-teriyaki", name: "Chicken Teriyaki Poke Bowl", category: "std-poke", isDualPrice: true, priceStd: 80, priceLrg: 160, desc: "Japanese Rice / Teriyaki Chicken / Shredded Cabbage / Cucumber / Edamame Beans / Julienne Carrots / Cherry Tomatoes / Boiled Egg / Teriyaki Dressing", emoji: "🍲" },
    { id: "std-pk-tuna", name: "Tinned Tuna Poke Bowl", category: "std-poke", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Japanese Rice / Tinned Tuna / Edamame Beans / Shredded Cabbage / Julienne Carrots / Cucumber / Green Beans / Cherry Tomatoes / Spring Onion / Creamy Soy Dressing", emoji: "🍲" },
    { id: "std-pk-protein", name: "High Protein Poke Bowl", category: "std-poke", isDualPrice: true, priceStd: 80, priceLrg: 160, desc: "Grilled Chicken Breast / Boiled Egg / Steamed Broccoli / Green Salad / Beans / Lentils / Light Dressing", emoji: "🍲" },

    { id: "std-st-beef", name: "Beef Stir-Fry", category: "std-stir", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Asian Beef Stir-Fry tossed with Rice or Noodles", emoji: "🥡" },
    { id: "std-st-chicken", name: "Chicken Stir-Fry", category: "std-stir", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Asian Chicken Stir-Fry tossed with Rice or Noodles", emoji: "🥡" },
    { id: "std-st-veg", name: "Vegetarian Stir-Fry", category: "std-stir", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Vegetable and Tofu Stir-Fry tossed with Rice or Noodles", emoji: "🥡" },

    { id: "std-ps-aglio", name: "Chicken Aglio e Olio Penne", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Fresh Garlic, Olive Oil and Parmesan Cheese with Chicken (Pivetti 00 Flour)", emoji: "🍝" },
    { id: "std-ps-courgette", name: "Spaghetti ala Courgette", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Spaghetti aglio e olio Courgette and Parmesan sprinkled with Chilli Flakes", emoji: "🍝" },
    { id: "std-ps-arrabbiata", name: "Penne Arrabbiata", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "A Spicy Italian pasta dish that packs a punch", emoji: "🍝" },
    { id: "std-ps-roasted", name: "Roasted Vegetable Penne", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Penne Pasta with Roasted vegetables cooked in a Napolitana Sauce and topped with Ricotta", emoji: "🍝" },
    { id: "std-ps-napolitana", name: "Chicken Napolitana Penne", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Chicken cooked in a Tomato-based Sauce, featuring Herbs, Onions and Garlic", emoji: "🍝" },
    { id: "std-ps-meatballs", name: "Spaghetti Meatballs", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Spaghetti Pasta served with Meatballs in a Rich Tomato Gravy", emoji: "🍝" },
    { id: "std-ps-spinach", name: "Creamy Spinach and Feta Penne", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Penne Pasta tossed in creamy spinach and topped with Danish Feta Cheese", emoji: "🍝" },
    { id: "std-ps-alfredo", name: "Chicken Alfredo Linguini Pasta", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Tender grilled chicken slices paired with long, silky linguine pasta coated in a velvety cream sauce", emoji: "🍝" },
    { id: "std-ps-oxtail", name: "Deboned Oxtail Risotto", category: "std-pasta", isDualPrice: true, priceStd: 120, priceLrg: 200, desc: "A rich, comforting dish combining slow-braised, gelatinail oxtail meat with silky risotto rice", emoji: "🍛" },
    { id: "std-ps-porcini", name: "Porcini Mushroom Risotto", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "A Traditional, luxurious Italian rice dish known for its intense, nutty, and earthy flavour", emoji: "🍛" },
    { id: "std-ps-bolognese", name: "Spaghetti Bolognese", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "A thick, rich Bolognese with great depth of flavour", emoji: "🍝" },
    { id: "std-ps-carbonara", name: "Spaghetti Cacio e Pepe Carbonara", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "A Creamy Sauce made with Parmesan Cheese, Egg Yolk and Pepper", emoji: "🍝" },
    { id: "std-ps-pesto", name: "Chicken Pesto Penne", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Grilled Chicken tossed in Basil Pesto with a dash of Cream", emoji: "🍝" },
    { id: "std-ps-ravioli", name: "Butternut Napolitana Ravioli", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Butternut Ravioli with a Tomato-based Sauce, featuring Herbs, Onions and Garlic", emoji: "🍝" },
    { id: "std-ps-lasagne", name: "Beef Lasagne", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Layers of Savoury Bolognese Sauce, Creamy Béchamel Sauce, Pasta Sheets and topped with Bubbling Melted Cheese", emoji: "🍝" },
    { id: "std-ps-macmac", name: "Macaroni Cheese and Macon", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "A classic comfort food featuring cooked macaroni pasta covered in a rich, creamy cheese sauce", emoji: "🍝" },
    { id: "std-ps-aubergine", name: "Aubergine and Courgette Lasagne", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Layers of Aubergine and Courgette, Creamy Béchamel Sauce, Pasta Sheets and topped with Bubbling Melted Cheese", emoji: "🍝" },
    { id: "std-ps-gnocchi", name: "Type-Mafia Gnocchi", category: "std-pasta", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Creamy Bolognaise with Mushroom and Chilli", emoji: "🍝" },
    { id: "std-ps-prawn", name: "Creamy Lemon Prawn & Calamari Spaghetti", category: "std-pasta", isDualPrice: true, priceStd: 145, priceLrg: 300, desc: "Spaghetti, Prawns and Calamari tossed in a Zesty Lemon Cream Sauce", emoji: "🍝" },

    { id: "std-wr-middle", name: "Middle Eastern Wrap", category: "std-wrap", isDualPrice: false, priceStd: 80, desc: "Chicken / Hummus / Herb salad / Tahini / Lentils (Low-GI)", emoji: "🌯" },
    { id: "std-wr-mexican", name: "Mexican Grilled Chicken Wrap", category: "std-wrap", isDualPrice: false, priceStd: 80, desc: "Grilled Chicken / Honey Mustard Aioli / Lettuce / Cucumber / Spring onion / Spicy Beans", emoji: "🌯" },
    { id: "std-wr-bbq", name: "BBQ Beef Wrap", category: "std-wrap", isDualPrice: false, priceStd: 80, desc: "BBQ Beef Strips / Roasted Garlic Aioli / Gherkins / Coleslaw / Roasted Sweet Potato", emoji: "🌯" },
    { id: "std-wr-salmon", name: "Salmon Wholewheat Wrap", category: "std-wrap", isDualPrice: false, priceStd: 80, desc: "Smoked Salmon / Cream Cheese / Onion / Capers / Herb Salad", emoji: "🌯" },
    { id: "std-wr-halloumi", name: "Halloumi Wrap", category: "std-wrap", isDualPrice: false, priceStd: 80, desc: "Halloumi / Roasted Vegetables / Herbs / Honey Mustard Aioli / Spicy Beans", emoji: "🌯" },

    { id: "std-sd-grilled", name: "Grilled Chicken Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Grilled Chicken / Honey Mustard Aioli / Lettuce / Cucumber / Spring onion", emoji: "🥪" },
    { id: "std-sd-egg", name: "Egg Mayonnaise Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Egg Mayonnaise / Lettuce / Gherkins / Roasted Peppers", emoji: "🥪" },
    { id: "std-sd-beef", name: "Roast Beef Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Roast Beef / Roasted Garlic Aioli / Tomato Jam / Rocket", emoji: "🥪" },
    { id: "std-sd-napoli", name: "Napoli Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Napoli Salami / Sweet Provolone / Grilled Marinated Vegetables", emoji: "🥪" },
    { id: "std-sd-wafer", name: "Wafer Thin Chicken Roll", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Wafer thin Chicken Roll / Aioli / Cheddar Cheese / Sundried Tomato / Salad", emoji: "🥪" },
    { id: "std-sd-goat", name: "Goat Cheese Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Goat Cheese / Tomato / Parsley Pesto / Cucumber", emoji: "🥪" },
    { id: "std-sd-me", name: "Middle Eastern Chicken Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Chicken / Tahini butter / hummus / grilled veg / herb salad", emoji: "🥪" },
    { id: "std-sd-jersey", name: "Jersey Milk Lamb Prosciutto", category: "std-sandwich", isDualPrice: false, priceStd: 90, desc: "Jersey Milk Cheese / Lamb Prosciutto / Wild Rocket / Mature Balsamic Drizzle", emoji: "🥪" },
    { id: "std-sd-mayo", name: "Chicken Mayonnaise Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Standard Creamy Chicken Mayonnaise filling", emoji: "🥪" },
    { id: "std-sd-met", name: "Macon, Egg, Cheese & Tomato Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Layered Breakfast Filling sandwich build", emoji: "🥪" },
    { id: "std-sd-mct", name: "Macon, Cheese and Tomato Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Standard savory filling combination", emoji: "🥪" },
    { id: "std-sd-ct", name: "Cheese and Tomato Sandwich", category: "std-sandwich", isDualPrice: false, priceStd: 80, desc: "Classic operational baseline vegetarian option", emoji: "🥪" },

    { id: "std-hd-mexican", name: "Mexican Beef Hot Dog", category: "std-hotdog", isDualPrice: false, priceStd: 80, desc: "Chorizo Beef Hot Dog / Mexican Salsa / Chimichurri Sauce / Cheese", emoji: "🌭" },
    { id: "std-hd-classic", name: "Beef Hot Dog", category: "std-hotdog", isDualPrice: false, priceStd: 80, desc: "Beef Hot Dog / Honey Mustard Aioli / Fried Onion / Tomato Sauce", emoji: "🌭" },
    { id: "std-hd-french", name: "French Beef Hot Dog", category: "std-hotdog", isDualPrice: false, priceStd: 80, desc: "Beef Hot Dog / Aioli / Mustard / Homemade pickled Gherkins in a Baguette", emoji: "🌭" },

    { id: "std-bg-classic", name: "Classic Burger", category: "std-burger", isDualPrice: false, priceStd: 80, desc: "150g Beef Patty or Grilled Chicken Fillet or Halloumi. Topped with Aioli Special Sauce / Sliced Tomato / Gherkins / Lettuce", emoji: "🍔" },
    { id: "std-bg-cheese", name: "Cheese Burger", category: "std-burger", isDualPrice: false, priceStd: 80, desc: "150g Beef Patty or Grilled Chicken Fillet or Halloumi. Topped with Cheese / Aioli Special Sauce / Sliced Tomato / Gherkins / Lettuce", emoji: "🍔" },

    { id: "std-ft-chksweet", name: "Chicken Fillet with Sweet Potato & Broccoli", category: "std-fitness", isDualPrice: false, priceStd: 80, desc: "Low GI – Low Fat – Prepared completely oil-free with Steamed Broccoli.", emoji: "💪" },
    { id: "std-ft-chkrice", name: "Chicken Fillet with Brown Rice & Broccoli", category: "std-fitness", isDualPrice: false, priceStd: 80, desc: "Low GI – Low Fat – Prepared completely oil-free with Savoury Brown Rice.", emoji: "💪" },
    { id: "std-ft-chkveg", name: "Chicken Fillet with Broccoli & Veg", category: "std-fitness", isDualPrice: false, priceStd: 80, desc: "Low GI – Low Fat – Prepared completely oil-free with assorted Seasonal Veg.", emoji: "💪" },
    { id: "std-ft-befsweet", name: "Beef Fillet with Sweet Potato & Broccoli", category: "std-fitness", isDualPrice: false, priceStd: 130, desc: "Lean Grilled Beef Fillet served with Roasted Sweet Potato and clean Steamed Broccoli.", emoji: "💪" },
    { id: "std-ft-befrice", name: "Beef Fillet with Brown Rice & Broccoli", category: "std-fitness", isDualPrice: false, priceStd: 130, desc: "Lean Grilled Beef Fillet served with Steamed Brown Rice and clean Steamed Broccoli.", emoji: "💪" },
    { id: "std-ft-befveg", name: "Beef Fillet with Broccoli & Seasonal Veg", category: "std-fitness", isDualPrice: false, priceStd: 130, desc: "Lean Grilled Beef Fillet served with Steamed Broccoli and sorted Seasonal Vegetables.", emoji: "💪" },

    { id: "std-sp-butternut", name: "Ginger & Honey Butternut Soup", category: "std-soups", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Served with a Fresh Panini Roll and Butter", emoji: "🥣" },
    { id: "std-sp-lentil", name: "Pea, Tomato & Lentil Soup", category: "std-soups", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Served with a Fresh Panini Roll and Butter", emoji: "🥣" },
    { id: "std-sp-barley", name: "Barley and Vegetable Soup", category: "std-soups", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Served with a Fresh Panini Roll and Butter", emoji: "🥣" },

    { id: "std-rm-chicken", name: "Pulled Chicken Ramen Bowl", category: "std-ramen", isDualPrice: true, priceStd: 80, priceLrg: 160, desc: "Pulled Chicken / Noodles / Vegetables / Chicken Broth / Chilli Oil on the side", emoji: "🍜" },
    { id: "std-rm-brisket", name: "Slow Cooked Brisket Ramen Bowl", category: "std-ramen", isDualPrice: true, priceStd: 80, priceLrg: 160, desc: "Slow Cooked Brisket / Noodles / Vegetables / Marrow Bone Broth / Chilli Oil on the side", emoji: "🍜" },
    { id: "std-rm-tofu", name: "Tofu and Vegetable Ramen Bowl", category: "std-ramen", isDualPrice: true, priceStd: 80, priceLrg: 160, desc: "Tofu / Noodles / Vegetables / Vegetable Broth / Chilli Oil on the side", emoji: "🍜" },

    { id: "std-vg-butternut", name: "Vegan Roasted Butternut Salad", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Roasted Butternut / Sundry Tomato / Roasted Cashew Nuts / Rocket / Quinoa Sprinkles / Basil / Maple Dressing", emoji: "🌱" },
    { id: "std-vg-couscous", name: "Vegan Roasted Veg & Couscous Salad", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Roasted Seasonal Vegetables / Wholewheat Couscous / Orange Honey Balsamic Dressing", emoji: "🌱" },
    { id: "std-vg-green", name: "Vegan Green Salad", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Fresh Mixed Greens tossed in classic house vegan vinaigrette", emoji: "🌱" },
    { id: "std-vg-potato", name: "Vegan Potato Salad", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Potato Salad tossed in a clean, oil-base Vinaigrette Dressing", emoji: "🌱" },
    { id: "std-vg-courgette", name: "Vegan Spaghetti ala Courgette Pasta", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Spaghetti aglio e olio Courgette sprinkled with Chilli Flakes", emoji: "🌱" },
    { id: "std-vg-arrabbiata", name: "Vegan Penne Arrabbiata Pasta", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "A Spicy Italian pasta dish that packs a serious punch", emoji: "🌱" },
    { id: "std-vg-roasted", name: "Vegan Roasted Vegetable Penne", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Penne Pasta with Roasted vegetables cooked in a Napolitana Sauce", emoji: "🌱" },
    { id: "std-vg-ravioli", name: "Vegan Butternut Napolitana Ravioli", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Butternut Ravioli with a Tomato-based Sauce featuring Herbs, Onions and Garlic", emoji: "🌱" },
    { id: "std-vg-lasagne", name: "Vegan Aubergine & Courgette Lasagne", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 140, desc: "Layers of Aubergine, Courgette, Tomato-based sauce and Pasta Sheets", emoji: "🌱" },
    { id: "std-vg-stir", name: "Vegan Vegetarian Stir-Fry", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 120, desc: "Vegetable and Tofu Stir-Fry tossed with Rice Noodles", emoji: "🌱" },
    { id: "std-vg-poke", name: "Vegan Mediterranean Poke Bowl", category: "std-vegan", isDualPrice: true, priceStd: 80, priceLrg: 130, desc: "Hummus / Whole Chickpeas / Cucumber / Cherry Tomatoes / Tahini / Pita Bread", emoji: "🌱" },
    { id: "std-vg-sanmed", name: "Mediterranean Vegan Sandwich", category: "std-vegan", isDualPrice: false, priceStd: 80, desc: "Tomato / Basil / Cucumber / Roasted Peppers", emoji: "🌱" },
    { id: "std-vg-sanhum", name: "Hummus & Roasted Vegetable Vegan Sandwich", category: "std-vegan", isDualPrice: false, priceStd: 80, desc: "Hummus / Roasted Vegetables / Cherry Tomato", emoji: "🌱" },

    { id: "std-sd-cheese", name: "Cheese Sauce", category: "std-sides", isDualPrice: false, priceStd: 35, desc: "Rich and creamy classic melted cheese sauce", emoji: "🧀" },
    { id: "std-sd-jalapeno", name: "Cheesy Jalapeno Sauce", category: "std-sides", isDualPrice: false, priceStd: 35, desc: "Melted cheese sauce with kicked up diced green jalapenos", emoji: "🧀" },
    { id: "std-sd-mush", name: "Mushroom Sauce", category: "std-sides", isDualPrice: false, priceStd: 35, desc: "Creamy reduction mixed with pan-seared woodland mushrooms", emoji: "🍄" },
    { id: "std-sd-potwed", name: "Potato Wedges", category: "std-sides", isDualPrice: false, priceStd: 35, desc: "Crispy rustic skin-on seasoned potato wedges", emoji: "🍟" },
    { id: "std-sd-swtwed", name: "Sweet Potato Wedges", category: "std-sides", isDualPrice: false, priceStd: 35, desc: "Oven-baked sweet potato crispy wedges", emoji: "🍟" },
    { id: "std-sd-aslas", name: "Asian Slaw", category: "std-sides", isDualPrice: false, priceStd: 20, desc: "Crisp red and green cabbage tossed in ginger soy wash", emoji: "🥗" },
    { id: "std-sd-cole", name: "Coleslaw", category: "std-sides", isDualPrice: false, priceStd: 20, desc: "Traditional finely shredded cabbage dressing salad", emoji: "🥗" },
    { id: "std-sd-greek", name: "Village Greek Salad", category: "std-sides", isDualPrice: false, priceStd: 25, desc: "Tomatoes, cucumbers, onions, olives and premium feta blocks", emoji: "🥗" },
    { id: "std-sd-green", name: "Green Salad Side", category: "std-sides", isDualPrice: false, priceStd: 20, desc: "Crisp salad leaves paired with oil vinaigrette dressing", emoji: "🥗" },
    { id: "std-sd-potato", name: "Potato Salad Side", category: "std-sides", isDualPrice: false, priceStd: 25, desc: "Traditional cubed boiled potato tossed in creamy dressing", emoji: "🥗" }
];

// Operational State Control Parameters
let activeBasketArray = [];
let activeStandardCategory = 'all';
let activeCycleCategory = 'all';
let targetActiveDay = 'all';
let activeCycleWeek = 1;

function showPage(pageId) {
    // Hide all view tracks
    document.querySelectorAll('.page').forEach(view => view.style.display = 'none');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    // Explicit view projection toggle
    const targetedView = document.getElementById(`${pageId}-page`);
    if (targetedView) targetedView.style.display = 'block';
    
    const contextButton = document.getElementById(`nav-link-${pageId}`);
    if (contextButton) contextButton.classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Light Mode / Dark Mode Engine Toggle
function toggleThemeMode() {
    const bodyNode = document.body;
    if (bodyNode.classList.contains('dark-mode')) {
        bodyNode.classList.remove('dark-mode');
        bodyNode.classList.add('light-mode');
        triggerToastMessage("☀️ Switched to Corporate Light View Mode");
    } else {
        bodyNode.classList.remove('light-mode');
        bodyNode.classList.add('dark-mode');
        triggerToastMessage("🌙 Switched to Corporate Dark View Mode");
    }
}

function renderGridMatrix(domIdTarget, filteredDataset) {
    const targetWrapper = document.getElementById(domIdTarget);
    if (!targetWrapper) return;
    targetWrapper.innerHTML = '';

    if (filteredDataset.length === 0) {
        targetWrapper.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 4rem; color: var(--text-muted); font-size: 0.9rem;">No menu items found matching the selected criteria.</p>`;
        return;
    }

    filteredDataset.forEach(food => {
        const structuralCard = document.createElement('div');
        structuralCard.className = 'menu-item-card';

        let interactionPricingHtml = '';
        if (food.isDualPrice) {
            interactionPricingHtml = `
                <select class="size-select-box" id="size-select-${food.id}" onchange="updateCardPriceDisplay('${food.id}')">
                    <option value="std" data-price="${food.priceStd}">Standard — R${food.priceStd.toFixed(2)}</option>
                    <option value="lrg" data-price="${food.priceLrg}">Large — R${food.priceLrg.toFixed(2)}</option>
                </select>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="menu-item-price-val" id="price-view-${food.id}">R${food.priceStd.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="executeBasketAddition('${food.id}')">Add to Cart</button>
                </div>
            `;
        } else {
            interactionPricingHtml = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.5rem;">
                    <span class="menu-item-price-val">R${food.priceStd.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="executeBasketAddition('${food.id}')">Add to Cart</button>
                </div>
            `;
        }

        structuralCard.innerHTML = `
            <div class="menu-item-img-placeholder">
                ${food.emoji}
                ${food.day ? `<span class="card-day-badge">${food.day}</span>` : ''}
            </div>
            <div class="menu-item-content">
                <div>
                    <h3 class="menu-item-title">${food.name}</h3>
                    <p class="menu-item-desc">${food.desc}</p>
                </div>
                <div>${interactionPricingHtml}</div>
            </div>
        `;
        targetWrapper.appendChild(structuralCard);
    });
}

function updateCardPriceDisplay(itemId) {
    const selectNode = document.getElementById(`size-select-${itemId}`);
    const priceNode = document.getElementById(`price-view-${itemId}`);
    const selectedOption = selectNode.options[selectNode.selectedIndex];
    const targetPrice = parseFloat(selectedOption.getAttribute('data-price'));
    priceNode.innerText = `R${targetPrice.toFixed(2)}`;
}

function filterStandardCategory(categoryKey) {
    activeStandardCategory = categoryKey;
    document.querySelectorAll('.std-tab').forEach(t => t.classList.remove('active'));
    if (event && event.currentTarget) event.currentTarget.classList.add('active');
    applyFiltersAndSort();
}

function filterCycleCategory(categoryKey) {
    activeCycleCategory = categoryKey;
    document.querySelectorAll('.cycle-cat-tab').forEach(t => t.classList.remove('active'));
    if (event && event.currentTarget) event.currentTarget.classList.add('active');
    applyFiltersAndSort();
}

function filterDay(dayName) {
    targetActiveDay = dayName;
    document.querySelectorAll('.day-tab').forEach(t => {
        if (t.innerText === dayName || (dayName === 'all' && t.innerText.includes('Full Week'))) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
    applyFiltersAndSort();
}

function changeActiveWeek(selectedWeekNum) {
    activeCycleWeek = parseInt(selectedWeekNum);
    applyFiltersAndSort();
}

function applyFiltersAndSort() {
    // 1. Process Permanent À La Carte Matrix (Main Menu View)
    let standardCollection = fullMenuDataset.filter(item => !item.category.startsWith('cycle-'));
    if (activeStandardCategory !== 'all') {
        standardCollection = standardCollection.filter(item => item.category === activeStandardCategory);
    }
    renderGridMatrix('standard-items-grid', standardCollection);

    // 2. Process Scheduled 8 Week Cycle Matrix (8 Week Cycle View)
    let cycleCollection = fullMenuDataset.filter(item => item.category.startsWith('cycle-'));
    cycleCollection = cycleCollection.filter(item => item.week === activeCycleWeek);

    if (activeCycleCategory !== 'all') {
        cycleCollection = cycleCollection.filter(item => item.category === activeCycleCategory);
    }
    if (targetActiveDay !== 'all') {
        cycleCollection = cycleCollection.filter(item => item.day === targetActiveDay);
    }

    const sortRule = document.getElementById('sort-select').value;
    if (sortRule === 'price-low') cycleCollection.sort((x, y) => x.priceStd - y.priceStd);
    if (sortRule === 'price-high') cycleCollection.sort((x, y) => y.priceStd - x.priceStd);

    renderGridMatrix('cycle-items-grid', cycleCollection);
}

function searchFood(rawQuery) {
    const normalQuery = rawQuery.toLowerCase().trim();
    if (!normalQuery) { applyFiltersAndSort(); return; }

    const matches = fullMenuDataset.filter(item => 
        item.name.toLowerCase().includes(normalQuery) || 
        item.desc.toLowerCase().includes(normalQuery)
    );

    const standardMatches = matches.filter(item => !item.category.startsWith('cycle-'));
    const cycleMatches = matches.filter(item => item.category.startsWith('cycle-'));

    renderGridMatrix('standard-items-grid', standardMatches);
    renderGridMatrix('cycle-items-grid', cycleMatches);
}

function executeBasketAddition(itemId) {
    const originalObject = fullMenuDataset.find(obj => obj.id === itemId);
    let finalizedPrice = originalObject.priceStd;
    let explicitSizeLabel = "Standard";
    
    if (originalObject.isDualPrice) {
        const selectNode = document.getElementById(`size-select-${itemId}`);
        if (selectNode) {
            const selectedVal = selectNode.value;
            finalizedPrice = selectedVal === 'lrg' ? originalObject.priceLrg : originalObject.priceStd;
            explicitSizeLabel = selectedVal === 'lrg' ? "Large" : "Standard";
        }
    }

    const uniqueCartKey = `${itemId}-${explicitSizeLabel.toLowerCase()}`;
    const dynamicMatch = activeBasketArray.find(entry => entry.cartKey === uniqueCartKey);

    if (dynamicMatch) {
        dynamicMatch.quantity++;
    } else {
        activeBasketArray.push({
            cartKey: uniqueCartKey,
            id: itemId,
            name: originalObject.isDualPrice ? `${originalObject.name} (${explicitSizeLabel})` : originalObject.name,
            price: finalizedPrice,
            quantity: 1
        });
    }
    syncBasketState();
    triggerToastMessage(`Added ${originalObject.name} to basket.`);
}

function modifyQuantity(cartKey, mutationVal) {
    const trackingIndex = activeBasketArray.findIndex(item => item.cartKey === cartKey);
    if (trackingIndex !== -1) {
        activeBasketArray[trackingIndex].quantity += mutationVal;
        if (activeBasketArray[trackingIndex].quantity <= 0) activeBasketArray.splice(trackingIndex, 1);
    }
    syncBasketState();
}

function syncBasketState() {
    const badgeCounter = document.getElementById('cart-count');
    const itemContainer = document.getElementById('cart-items');
    const subtotalNode = document.getElementById('subtotal-val');
    const deliveryNode = document.getElementById('delivery-val');
    const ultimateTotalNode = document.getElementById('cart-total');
    const checkoutActionButton = document.getElementById('checkout-btn');

    const unifiedCount = activeBasketArray.reduce((acc, obj) => acc + obj.quantity, 0);
    badgeCounter.innerText = unifiedCount;

    if (!itemContainer) return;
    itemContainer.innerHTML = '';

    let accumulatedSubtotal = 0;

    if (activeBasketArray.length === 0) {
        itemContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:4rem 0; font-size:0.9rem;">Your basket is empty.</p>`;
        checkoutActionButton.disabled = true;
    } else {
        checkoutActionButton.disabled = false;
        activeBasketArray.forEach(item => {
            accumulatedSubtotal += (item.price * item.quantity);
            const explicitRow = document.createElement('div');
            explicitRow.className = 'cart-item';
            explicitRow.innerHTML = `
                <div>
                    <div style="font-weight:600; font-size:0.95rem; color:var(--brand-white);">${item.name}</div>
                    <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.2rem;">R${item.price.toFixed(2)} each</div>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="modifyQuantity('${item.cartKey}', -1)">-</button>
                    <span style="font-weight:600; font-size:0.9rem; width:15px; text-align:center;">${item.quantity}</span>
                    <button class="qty-btn" onclick="modifyQuantity('${item.cartKey}', 1)">+</button>
                </div>
            `;
            itemContainer.appendChild(explicitRow);
        });
    }

    let shippingFee = (accumulatedSubtotal >= 150 || accumulatedSubtotal === 0) ? 0 : 35;
    
    subtotalNode.innerText = `R${accumulatedSubtotal.toFixed(2)}`;
    deliveryNode.innerText = shippingFee === 0 ? "FREE" : `R${shippingFee.toFixed(2)}`;
    ultimateTotalNode.innerText = `R${(accumulatedSubtotal + shippingFee).toFixed(2)}`;
}

function handleCheckout(eventObj) {
    eventObj.preventDefault();
    const checkoutBtn = document.getElementById('submit-order-btn');
    
    checkoutBtn.innerText = "Processing via PayFast Secure API Gateway...";
    checkoutBtn.disabled = true;
    
    setTimeout(() => {
        triggerToastMessage("✨ PayFast Transaction Approved! Dispatched to production lines.");
        activeBasketArray = [];
        syncBasketState();
        checkoutBtn.innerText = "Authorize & Process Corporate Order";
        checkoutBtn.disabled = false;
        showPage('welcome'); // Redirect back to Home base safely
    }, 2000);
}

function triggerToastMessage(textContext) {
    const container = document.getElementById('toast');
    container.innerText = textContext;
    container.style.display = 'block';
    setTimeout(() => { container.style.display = 'none'; }, 3000);
}

function autoSelectCurrentDay() {
    const daysMap = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentSystemDayIndex = new Date().getDay();
    const currentDayName = daysMap[currentSystemDayIndex];

    if (['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(currentDayName)) {
        filterDay(currentDayName);
    } else {
        filterDay('all');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    autoSelectCurrentDay();
    applyFiltersAndSort();
    syncBasketState();
});