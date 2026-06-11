import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-produit-details',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './produit-details.html',
  styleUrl: './produit-details.css',
})
export class ProduitDetails {}
