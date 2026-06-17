import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet, Router, ActivatedRoute } from '@angular/router';
import { ProduitServices } from '../../services/produit-services';
import { Produit } from '../../models/produits';

@Component({
  selector: 'app-produit-details',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './produit-details.html',
  styleUrl: './produit-details.css',
})
export class ProduitDetails implements OnInit {
  produitservice =inject(ProduitServices)
  routeur = inject(Router)
  route = inject(ActivatedRoute)
  detailProduit :Produit | undefined
  ngOnInit(): void {
    const details = this.route.snapshot.paramMap.get('id')
    const detailId = Number(details)
    if(detailId){
      this.detailProduit=this.produitservice.recuperationId(detailId)
      if(!this.detailProduit){
        this.routeur.navigate(['/'])
      }
    }
    else{
      console.log("le produits n'existe pas", detailId)
      this.routeur.navigate(['/'])
    }
  }
  modifierproduit(){
    
  }
}
