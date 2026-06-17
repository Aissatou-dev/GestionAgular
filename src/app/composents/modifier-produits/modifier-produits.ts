import { Component, inject, OnInit } from '@angular/core';
import { ProduitServices } from '../../services/produit-services';
import { Produit } from '../../models/produits';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-modifier-produits',
  imports: [RouterLink, RouterOutlet, FormsModule],
  templateUrl: './modifier-produits.html',
  styleUrl: './modifier-produits.css',
})
export class ModifierProduits implements OnInit {

  produitService = inject(ProduitServices);
  router = inject(ActivatedRoute);
  route = inject(Router);

  categories = this.produitService.categories;

  produitAmodifier: Produit | null = null;

modifierProduit(): void {
  if (this.produitAmodifier) {
    this.produitService.modifier(this.produitAmodifier);
    this.route.navigate(['/produits']);
  }
}

  ngOnInit(): void {
    const idProduit = this.router.snapshot.paramMap.get('id');

    if (idProduit) {
      const id = parseInt(idProduit, 10);
      const produit = this.produitService.recuperationId(id);

      if (produit) {
        this.produitAmodifier = produit;
      } else {
        alert('produit non trouvé');
        this.route.navigate(['/produits']);
      }
    }
  }
}