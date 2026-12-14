const dishes = {
  bissara: {
    name: "La bissara",
    description: "Une soupe épaisse de fèves ou de pois cassés, assaisonnée d’huile d’olive, de cumin et de paprika. Elle est servie chaude avec du pain.",
    highlight: "Une soupe réconfortante, souvent servie bien chaude avec du pain.",
    image: "assets/bissara-marocaine.png",
    fit: "contain",
    alt: "Bissara marocaine arrosée d’huile d’olive et saupoudrée d’épices",
    credit: "Photo fournie par vous",
    source: "assets/bissara-marocaine.png"
  },
  couscous: {
    name: "Le couscous tfaya",
    description: "Un couscous marocain garni de semoule, de légumes et de viande, accompagné de tfaya : des oignons confits aux raisins secs et à la cannelle.",
    highlight: "Un plat de partage dont la garniture varie selon les régions et les saisons.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Moroccan_couscous_of_tfaya.jpg/960px-Moroccan_couscous_of_tfaya.jpg",
    alt: "Couscous marocain tfaya garni de légumes et de viande",
    credit: "Samarrows · Wikimedia Commons · CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Moroccan_couscous_of_tfaya.jpg"
  },
  tagine: {
    name: "Le tajine marocain",
    description: "Un plat mijoté dans son plat en terre cuite, où la viande et les légumes cuisent lentement avec des épices. Les ingrédients changent selon les saisons et les traditions locales.",
    highlight: "Une cuisson lente en plat de terre, aux légumes et aux épices.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Moroccan_food_tagine.jpg/960px-Moroccan_food_tagine.jpg",
    alt: "Tajine marocain à la viande et aux légumes",
    credit: "Kim sosita · Wikimedia Commons · CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Moroccan_food_tagine.jpg"
  },
  pastilla: {
    name: "La pastilla d’agneau",
    description: "Une tourte marocaine à la pâte fine et croustillante, garnie ici d’agneau épicé. La pastilla peut aussi se préparer au poulet, avec des amandes et de la cannelle.",
    highlight: "Une spécialité de fête, croustillante et délicatement sucrée-salée.",
    image: "assets/pastilla-agneau.png",
    fit: "contain",
    alt: "Pastilla marocaine croustillante garnie de viande",
    credit: "Photo fournie par vous",
    source: "assets/pastilla-agneau.png"
  },
  medfouna: {
    name: "La medfouna de Rissani",
    description: "Surnommée « pizza berbère », cette spécialité du Tafilalet est un pain farci de viande, d’oignons et d’herbes, puis cuit au four. Elle est souvent partagée.",
    highlight: "Un pain farci à partager, spécialité des oasis du Tafilalet.",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Medfouna_or_Berber_Pizza_at_a_local_restaurant_near_Merzouga%2C_Errachidia%2C_Morocco.jpg/960px-Medfouna_or_Berber_Pizza_at_a_local_restaurant_near_Merzouga%2C_Errachidia%2C_Morocco.jpg",
    alt: "Medfouna ou pizza berbère servie près de Merzouga, dans la région d’Errachidia",
    credit: "Karima El Youbi · Wikimedia Commons · CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Medfouna_or_Berber_Pizza_at_a_local_restaurant_near_Merzouga,_Errachidia,_Morocco.jpg"
  }
};

const regions = {
  tanger: { name: "Tanger-Tétouan", dish: "bissara", note: "La bissara, soupe de fèves souvent servie bien chaude avec du pain, est appréciée dans le nord du Maroc." },
  "al-hoceima": { name: "Taza-Al Hoceïma-Taounate", dish: "tagine", note: "Les tajines mijotés aux légumes et aux épices font partie des plats familiaux que l’on retrouve dans la région." },
  kenitra: { name: "Gharb-Chrarda", dish: "couscous", note: "Le couscous du vendredi rassemble semoule, légumes et bouillon dans un plat de partage." },
  oujda: { name: "L’Oriental", dish: "bissara", note: "La bissara, soupe nourrissante de légumineuses assaisonnée au cumin, se déguste dans plusieurs villes de l’Oriental." },
  fes: { name: "Fès-Boulemane", dish: "pastilla", note: "La pastilla fassie, sucrée-salée et garnie d’amandes et d’épices, est un grand classique des repas de fête." },
  rabat: { name: "Rabat-Salé", dish: "couscous", note: "La tfaya aux oignons confits et aux raisins secs apporte une note douce et épicée au couscous de fête." },
  casablanca: { name: "Grand Casablanca", dish: "tagine", note: "Les tables de la métropole proposent une grande variété de tajines, préparés avec les produits du marché." },
  chaouia: { name: "Chaouia-Ouardigha", dish: "couscous", note: "Le couscous se décline selon les récoltes, les légumes de saison et les habitudes des familles." },
  "beni-mellal": { name: "Tadla-Azilal", dish: "tagine", note: "Dans le centre du pays, les tajines mijotés sont préparés avec des ingrédients et des épices qui varient selon les foyers." },
  meknes: { name: "Meknès-Tafilalet", dish: "medfouna", note: "Dans le Tafilalet, la medfouna est un pain farci cuit au four, apprécié notamment autour de Rissani et d’Erfoud." },
  safi: { name: "Doukkala-Abda", dish: "couscous", note: "Le couscous marocain est un plat de partage dont la garniture suit les produits disponibles et les traditions locales." },
  marrakech: { name: "Marrakech-Tensift-Al Haouz", dish: "tagine", note: "À Marrakech, les tajines mijotés font partie des plats emblématiques que l’on retrouve sur les tables et dans les marchés." },
  agadir: { name: "Souss-Massa-Drâa", dish: "tagine", note: "La cuisine du Souss met à l’honneur les produits du terroir, cuisinés en tajines aux épices et aux légumes." },
  guelmim: { name: "Guelmim-Es Semara", dish: "couscous", note: "Dans le Sud, le couscous accompagne les repas de fête et se décline selon les produits des oasis et des saisons." },
  laayoune: { name: "Laâyoune-Boujdour", dish: "tagine", note: "Les plats mijotés et les repas partagés occupent une place importante dans les traditions culinaires du Sud." },
  dakhla: { name: "Oued Ed-Dahab-Lagouira", dish: "tagine", note: "Les produits du littoral et les recettes mijotées se rencontrent dans la cuisine de cette région tournée vers l’Atlantique." }
};

const dishRegion = document.querySelector("#dish-region");
const dishName = document.querySelector("#dish-name");
const dishDescription = document.querySelector("#dish-description");
const dishAccompaniment = document.querySelector("#dish-accompaniment");
const dishImage = document.querySelector("#dish-image");
const dishCredit = document.querySelector("#dish-credit");
const regionButtons = document.querySelectorAll(".region-button");
const mapMarkers = document.querySelectorAll(".map-marker");

function selectRegion(regionId) {
  const region = regions[regionId];
  if (!region) return;

  const dish = dishes[region.dish];
  dishRegion.textContent = region.name;
  dishName.textContent = dish.name;
  dishDescription.textContent = region.note;
  dishAccompaniment.textContent = dish.highlight;
  dishImage.src = dish.image;
  dishImage.alt = dish.alt;
  dishImage.classList.toggle("dish-image--contain", dish.fit === "contain");
  dishCredit.href = dish.source;
  dishCredit.textContent = dish.credit;

  regionButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.region === regionId));
  });
  mapMarkers.forEach((marker) => {
    const isActive = marker.dataset.region === regionId;
    marker.classList.toggle("is-active", isActive);
    marker.setAttribute("aria-pressed", String(isActive));
  });
}

regionButtons.forEach((button) => {
  button.addEventListener("click", () => selectRegion(button.dataset.region));
});

mapMarkers.forEach((marker) => {
  marker.addEventListener("click", () => selectRegion(marker.dataset.region));
});

selectRegion("marrakech");
