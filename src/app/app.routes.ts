import { Routes } from '@angular/router';
import { FormulaireAjout } from './composents/formulaire-ajout/formulaire-ajout';
import { Produits } from './composents/produits/produits';
import { ProduitDetails } from './composents/produit-details/produit-details';
import { ModifierProduits } from './composents/modifier-produits/modifier-produits';
export const routes: Routes = [
    {path:'', redirectTo:'produits', pathMatch:'full'},
    //{path:'produits', component:Produits}, c'est pour charger le component c'est la meme chose avec la ligne 8 mais la lign 8 est plus [performant]
    {path:'produits', loadComponent:()=>import('./composents/produits/produits').then(m=>m.Produits)},
    {path:'ajouter', component:FormulaireAjout},
    {path:'details/:id', component:ProduitDetails},
    {path:'modifier/:id', component:ModifierProduits},
];
