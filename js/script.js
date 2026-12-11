function genererContenu() {
  // Obtenir l'élément avec l'id démo et lui ajouter des éléments h2 et p
   let demo = document.getElementById("demo"); //Récupérer un élément HTML

    let nombre = document.getElementById("qty").value;
    let titre = document.getElementById("titre").value; //Récupérer la valeur d'un input getElementById() récupère le champ. .value récupère ce que l'utilisateur a écrit dedans.
    let texte = document.getElementById("contenu").value;

    demo.innerHTML = ""; //Cela supprime l'ancien contenu avant d'en générer du nouveau.

    //Créer une boucle :
    for (let i = 0; i < nombre; i++) {

        let h2 = document.createElement("h2"); //Cette ligne crée un titre, mais ne l'affiche pas encore sur la page.
        h2.textContent = titre + " " + i; //Cette ligne donne un contenu au titre.
        h2.setAttribute("monId", "Id" + i); //Cela permet d'identifier chaque titre généré.
        let aside = document.createElement("aside");

        aside.textContent = "Plus de détails à propos de: " + i;

        h2.addEventListener("mousedown", function(event) {

            console.log(event);

            console.log(event.target);

            console.log(event.target.getAttribute("monId"));

            if (event.target.style.backgroundColor === "gray") {

                event.target.style.backgroundColor = "white";

            } else {

                event.target.style.backgroundColor = "gray";
            }
});
        h2.addEventListener("mouseenter", function() {

              aside.classList.add("show");
          });

          h2.addEventListener("mouseleave", function() {

              aside.classList.remove("show");
          });

        let p = document.createElement("p"); //Cette ligne donne un contenu au paragraphes.
        p.textContent = texte + " " + i;

        demo.appendChild(h2); //Cette ligne place le titre dans le div demo.
        demo.appendChild(aside);
        demo.appendChild(p);

        
    }
}
  
function changerStyle() {
  // Obtenir les éléments p qui sont sous le div demo et changer la couleur spécifiée dans l'input
   let couleur = document.getElementById("couleur").value;

    let paragraphes = document.querySelectorAll("#demo p"); //Cette ligne récupère uniquement les paragraphes 
                                                            //qui se trouvent dans le div demo.  Parce que cela récupérerait tous les paragraphes de la page, alors que le professeur veut uniquement modifier ceux que tu as générés.
    let titres = document.querySelectorAll("#demo h2"); //Cette ligne récupère uniquement les titres

    let elements = document.querySelectorAll("#demo h2, #demo p"); ////Cette ligne récupère uniquement les titres et paragraphes

    for (let i = 0; i < paragraphes.length; i++) {

        paragraphes[i].style.color = couleur; //Cette ligne modifie la couleur du paragraphe actuel.
    }
}
  
function changerClassBoutons() {
  // Obtenir les éléments boutons et changer leur className pour celui qui est spécifié dans l'input
    
  // 1. Récupérer la valeur du champ
  let classe = document.getElementById("btnClass").value; 
    //let classe	Crée une variable nommée classe
    //document	Représente ta page HTML
    //getElementById("btnClass")	Recherche l'élément ayant l'ID btnClass
    //.value	Récupère le texte écrit dans le champ
    //D'où vient btnClass ?
    //Il provient directement de ton index.html :
  // 2. Récupérer tous les boutons
        let boutons = document.querySelectorAll("button"); 
  // 3. Parcourir les boutons 
        for (let i = 0; i < boutons.length; i++) { 
  // 4. Modifier la classe de chaque bouton
            boutons[i].className = classe; 
        }
}