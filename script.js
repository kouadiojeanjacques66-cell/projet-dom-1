// 1. Fonction pour calculer et mettre à jour le prix total du panier
function updateTotal() {
  let total = 0;
  // On sélectionne toutes les cartes produits encore présentes dans le panier
  const cards = document.querySelectorAll(".card-body .card");

  cards.forEach((card) => {
    // Récupération du prix unitaire (on enlève le signe "$" et les espaces)
    const unitPriceText = card.querySelector(".unit-price").textContent;
    const unitPrice = parseFloat(unitPriceText.replace("$", "").trim());

    // Récupération de la quantité actuelle
    const quantity = parseInt(card.querySelector(".quantity").textContent);

    // Ajout au total global
    total += unitPrice * quantity;
  });

  // Affichage du total mis à jour
  document.querySelector(".total").textContent = ${total} $;
}

// 2. Gestion des boutons "+" (augmenter la quantité)
const plusButtons = document.querySelectorAll(".fa-plus-circle");
plusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // La quantité est l'élément juste après le bouton "+"
    const quantitySpan = this.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    quantity++;
    quantitySpan.textContent = quantity;
    updateTotal();
  });
});

// 3. Gestion des boutons "-" (diminuer la quantité sans descendre sous 0)
const minusButtons = document.querySelectorAll(".fa-minus-circle");
minusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // La quantité est l'élément juste avant le bouton "-"
    const quantitySpan = this.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
      updateTotal();
    }
  });
});

// 4. Gestion des boutons poubelle (supprimer l'article du panier)
const trashButtons = document.querySelectorAll(".fa-trash-alt");
trashButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    // On remonte jusqu'au conteneur parent de la carte produit pour la supprimer
    const productCard = this.closest(".card-body");
    productCard.remove();
    updateTotal();
  });
});

// 5. Gestion des boutons cœur (aimer / changer de couleur)
const heartButtons = document.querySelectorAll(".fa-heart");
heartButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    if (this.style.color === "red") {
      this.style.color = "black";
    } else {
      this.style.color = "red";
    }
  });
});