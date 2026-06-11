import { Component, signal } from '@angular/core';
import { FormulaireAjout } from './composents/formulaire-ajout/formulaire-ajout';
import { NavBar } from './composents/nav-bar/nav-bar';
import { Produits } from './composents/produits/produits';
import{ RouterOutlet }from "@angular/router";


@Component({
  selector: 'app-root',
  imports: [FormulaireAjout, NavBar, Produits, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestion_produits');
}
