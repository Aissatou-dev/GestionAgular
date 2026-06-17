import { Component, inject } from '@angular/core';
import { Produit } from '../../models/produits';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { ProduitServices } from '../../services/produit-services';


@Component({
  selector: 'app-produits',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './produits.html',
  styleUrls: ['./produits.css'],
})
export class Produits {
  produitservice= inject(ProduitServices);//injecter pour acceder au service
  route = inject(Router)
  produits= this.produitservice.produits
  listerProduits(){
    
  }
  suprimerProduit(id:number):void{
    const confirmation = confirm("voulez vous suprimer")
    if(confirmation){
      this.produitservice.suprimer(id);
    }
  }
  modifierProduit(id:number):void{
    this.route.navigate(["/modifier/:id"])
  
  }
  detailProduit(id:number){
     this.route.navigate(['/details/',id])
  }
 
 








//   categories = ['Electronics', 'Books', 'home'];
//   produits :Produit[]=[
//     {
//       id:1,
//       nom:'ordinateur',
//       actif:true,
//       description:'ordinateur de bureau',
//       categorie:'Electronics',
//       stock:0
//     },
//     {
//       id:2,
//       nom:'javaDEV',
//       actif:true,
//       description:'bon livre de programmation',
//       categorie:'Books',
//       stock:5
//     },
//     {
//       id:3,
//       nom:'immeuble',
//       actif:true,
//       description:'villa',
//       categorie:'home',
//       stock:19
//     }
//   ]

//  supprimerProduit(produit: Produit): void {
//   const confirmer = confirm("Voulez-vous supprimer ?");
//   console.log('produit suprime')
//   if (confirmer) {
//     this.produits = this.produits.filter((p: Produit) => p.id != produit.id);
//   }
// }

  
}
