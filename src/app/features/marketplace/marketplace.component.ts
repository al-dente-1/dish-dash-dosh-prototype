import { AfterViewInit, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { DatasetService, Listing } from '../../core/dataset.service';
import { ImpactBadgeComponent } from '../../shared/impact-badge.component';

@Component({ selector: 'app-marketplace', standalone: true, imports: [FormsModule, RouterLink, ImpactBadgeComponent], styles: [`
  .listing-actions { display: flex; align-items: center; gap: 12px; margin-top: 17px; border-top: 1px solid #e5e6dd; padding-top: 14px; }
  .listing-actions .listing-button { width: auto; flex: 1; margin: 0; border: 0; padding: 0; justify-content: flex-start; gap: 8px; }
  .cart-toggle { border: 1px solid var(--green); background: var(--green); color: #fff; padding: 9px 12px; font-size: 11px; font-weight: 800; border-radius: 3px; white-space: nowrap; }
  .cart-toggle:hover { background: #24463c; }
  .cart-toggle.in-cart { background: #e8f0e6; color: #3d7150; border-color: #b8cbb3; }
  .modal-cart { display: block; width: 100%; margin-top: 18px; padding: 14px; font-size: 12px; }
  .marketplace-banner { padding: 0; background: #e8efe6; color: var(--green); }
  .marketplace-banner h1 em { color: inherit; }
  .marketplace-banner p { color: #5c7062; }
  .marketplace-banner .page-banner-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(360px, .85fr); align-items: center; gap: 42px; }
  .marketplace-banner-copy { padding: 76px 0 80px 50px; }
  .marketplace-banner-image { display: block; width: 100%; max-width: 540px; height: auto; justify-self: end; align-self: stretch; object-fit: contain; }
  .market-section { padding-top: 12px; }
  @media (max-width: 760px) { .marketplace-banner .page-banner-row { grid-template-columns: 1fr; }.marketplace-banner-copy { padding: 60px 0; }.marketplace-banner-image { display: none; } }
  .marketplace-kits-card { min-height: 100%; overflow: hidden; background: #fff; border: 1px solid #e3e4dc; display: flex; flex-direction: column; border-radius: 0; transition: transform .2s, box-shadow .2s; }
  .marketplace-kits-card:hover { transform: translateY(-3px); box-shadow: 0 10px 24px #24403418; }.marketplace-kits-card > img { display: block; width: 100%; height: 230px; max-height: none; object-fit: cover; }.marketplace-kits-card > div { padding: 19px; }.marketplace-kits-card h3 { margin: 0 0 8px; color: var(--green); font-size: 17px; }.marketplace-kits-card p { margin: 0; color: #819087; font-size: 11px; line-height: 1.5; }.marketplace-kits-card > span { margin: auto 19px 19px; color: var(--green); font-size: 11px; font-weight: 800; border-top: 1px solid #e5e6dd; padding-top: 14px; width: auto; }
`], template: `
  <div class="page-banner marketplace-banner"><div class="container"><div class="page-banner-row"><div class="marketplace-banner-copy"><h1>Too good<br><em>to leave behind.</em></h1><p>Unique finds from one student space to the next.</p></div><img class="marketplace-banner-image" src="/images/Charity%20market-amico.svg" alt="People sharing second-hand essentials"></div></div></div>
  <section id="marketplace-heading" class="market-section container"><div class="market-top"><div><h2>Find your next<br><em>good thing.</em></h2></div></div><div class="market-controls"><label class="search-field"><span>⌕</span><input aria-label="Search listings" placeholder="Search the marketplace" [ngModel]="query()" (ngModelChange)="query.set($event)"></label><div class="filter-chips" aria-label="Filter listings by category">@for(cat of categories; track cat){<button type="button" [class.active]="category() === cat" (click)="category.set(cat)">{{cat}}</button>}</div></div><div class="market-grid"><a class="marketplace-kits-card" routerLink="/kits"><img src="/images/complete-kit.jpeg" alt="Complete student kitchen kit"><div><h3>Ready-Made Kits</h3><p>Start with a ready-made Dining, Kitchen or Complete Kit.</p></div><span>Shop starter kits ↗</span></a>@for(item of filtered(); track item.id){<article class="listing-card"><div class="listing-image" [class]="'listing-image '+item.color"><span class="listing-category">{{item.category}}</span>@if(item.image){<img class="listing-photo" [src]="item.image" [alt]="item.name" loading="lazy">} @else {<span class="listing-emoji" aria-hidden="true">{{item.icon}}</span>}<span class="listing-item-no">FIND / {{item.id < 10 ? '0' + item.id : item.id}}</span></div><div class="listing-body"><div class="listing-title"><h3>{{item.name}}</h3><strong>£{{item.price}}</strong></div><p>{{item.description}}</p><div class="listing-meta"><span class="condition">● {{item.condition}}</span><app-impact-badge /></div><div class="listing-actions"><button type="button" class="listing-button" (click)="openListing.set(item)">View item <span>↗</span></button><button type="button" class="cart-toggle" [class.in-cart]="cart.hasListing(item.id)" (click)="cart.toggleListing(item.id)" [attr.aria-pressed]="cart.hasListing(item.id)">{{ cart.hasListing(item.id) ? 'In cart ✓' : 'Add to cart +' }}</button></div></div></article>} @empty {<div class="empty-state">No finds match your search. Try another term or category.</div>}</div><div class="market-note"><p><strong>Thoughtful secondhand, all year long.</strong><br>Add finds to your cart and check out alongside your kit. Checkout is a concept preview: nothing is charged.</p></div></section>
  @if(openListing(); as item){<div class="modal-backdrop" (click)="openListing.set(null)"><div class="listing-modal" role="dialog" aria-modal="true" aria-label="Listing details" (click)="$event.stopPropagation()"><button class="modal-close" type="button" aria-label="Close listing" (click)="openListing.set(null)">×</button><div class="modal-image" [class]="'modal-image '+item.color">@if(item.image){<img class="listing-photo" [src]="item.image" [alt]="item.name">} @else {{{item.icon}}}</div><div class="modal-info"><div class="eyebrow">CAMPUS FIND / {{item.id < 10 ? '0' + item.id : item.id}}</div><h2>{{item.name}}</h2><strong class="modal-price">£{{item.price}}</strong><p>{{item.description}}</p><div class="modal-details"><span>Condition</span><strong>{{item.condition}}</strong></div><div class="modal-details"><span>Category</span><strong>{{item.category}}</strong></div><app-impact-badge/><button type="button" class="cart-toggle modal-cart" [class.in-cart]="cart.hasListing(item.id)" (click)="cart.toggleListing(item.id)" [attr.aria-pressed]="cart.hasListing(item.id)">{{ cart.hasListing(item.id) ? 'In cart ✓ (tap to remove)' : 'Add to cart · £' + item.price }}</button><div class="modal-protection">Checkout is a demo: nothing is charged and no order is placed.</div></div></div></div>}` })
export class MarketplaceComponent implements AfterViewInit {
  data = inject(DatasetService); cart = inject(CartService); private route = inject(ActivatedRoute); query = signal(''); category = signal('All finds'); openListing = signal<Listing|null>(null);
  categories = ['All finds', 'Room', 'Kitchen', 'Laundry', 'Tech', 'Books', 'Sports', 'Fancy dress', 'Quirky finds'];
  filtered = computed(() => this.data.listings.filter(item => (this.category() === 'All finds' || item.category === this.category()) && (item.name + ' ' + item.description).toLowerCase().includes(this.query().toLowerCase().trim())));
  ngAfterViewInit(): void {
    this.route.fragment.subscribe(fragment => {
      if (!fragment) return;
      setTimeout(() => document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    });
  }
}
