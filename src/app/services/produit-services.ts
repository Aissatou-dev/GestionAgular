import { Injectable, signal } from '@angular/core';
import { Produit } from '../models/produits';

@Injectable({
  providedIn: 'root',
})
export class ProduitServices {
   categories = ['Electronics', 'Books', 'home'];
  private _produits=signal<Produit[]>([
    {
      id:1,
      nom:'ordinateur',
      actif:true,
      description:'ordinateur de bureau',
      categorie:'Electronics',
      prix:230000,
      stock:0
    },
    {
      id:2,
      nom:'javaDEV',
      actif:true,
      description:'bon livre de programmation',
      categorie:'Books',
      prix:2000,
      stock:5
    },
    {
      id:3,
      nom:'immeuble',
      actif:true,
      description:'villa',
      categorie:'home',
      prix:200000,
      stock:19
    }
  ]);
  readonly produits = this._produits.asReadonly();//lire tous les donnes en lecture seule
  //methode ajouter()pour ajouter un produit avec l'incrementation de l'id
  ajoute(produit:Omit<Produit, 'id'>):void{
    const nouveauId = Math.max(0,...this.produits().map(p =>p.id)) +1;
    this._produits.update(liste=> [...liste, {...produit, id:nouveauId}])
  }
  suprimer(id:number):void{
    this._produits.update(liste =>liste.filter(p =>p.id !=id));
  }
  modifier(produit:Produit){
    this._produits.update(liste=>liste.map(p=>p.id===produit.id?{...produit}:p))
  }
   recuperationId(id:number):Produit | undefined{
    return this._produits().find(p=>p.id===id);
  }
  details(id:number){
    return this.recuperationId(id);
  }

}
