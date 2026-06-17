import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { ProduitServices } from '../../services/produit-services';
import { Produit } from '../../models/produits';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-formulaire-ajout',
  imports: [RouterLink,RouterOutlet, FormsModule],
  templateUrl: './formulaire-ajout.html',
  styleUrl: './formulaire-ajout.css',
})
export class FormulaireAjout {
    categories = ['Electronics', 'Books', 'home'];
  produitService =inject(ProduitServices);
  route = inject(Router)
  nouveuproduit:Omit<Produit, 'id'> = {
    nom:'',
    description:'',
    categorie:'',
    stock:0,
    prix:0,
    actif:true
  };
  ajouterProduit():void{
    this.produitService.ajoute(this.nouveuproduit);
     this.route.navigate(['/produits']);
    

  }
}
