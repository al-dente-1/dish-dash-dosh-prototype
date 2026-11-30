import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { DatasetService } from '../../core/dataset.service';
import { ImpactBadgeComponent } from '../../shared/impact-badge.component';

@Component({
  selector: 'app-kits',
  standalone: true,
  imports: [RouterLink, ImpactBadgeComponent],
  styles: [`
    .kit-visual {
      isolation: isolate;
      height: auto;
      aspect-ratio: 16 / 9;
    }

    .kit-visual::before {
      display: none;
    }

    .kit-photo {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      z-index: 0;
    }

    .kit-tag,
    .visual-caption {
      z-index: 2;
    }

    .kit-visual .kit-tag {
      background: var(--green);
      color: #fff;
    }

    .kit-actions { display: grid; gap: 8px; margin-top: auto; }
    .kit-bottom { margin-bottom: 14px; }
    .kit-actions .button { justify-content: center; padding: 13px 14px; font-size: 11px; width: 100%; }
    .kit-cart-button { background: transparent; color: var(--green); border: 1px solid var(--green); }
    .kit-cart-button.in-cart { background: #e8f0e6; color: #3d7150; border-color: #b8cbb3; }
    .kit-title-row p { height: 3em; overflow: hidden; }
    .kit-includes { height: 225px; overflow-y: auto; }
    .kits-section { padding-top: 12px; padding-bottom: 24px; }
    .kit-price-compare { margin: 30px 0 8px; padding: 24px; border: 1px solid #dce2d9; border-radius: 6px; background: #eef3eb; }
    .kit-price-compare h3 { margin: 0 0 18px; color: var(--green); font-size: 24px; }
    .price-row { display: grid; grid-template-columns: minmax(160px, 1fr) minmax(80px, 2fr) 45px; align-items: center; gap: 12px; margin: 11px 0; color: #4e6153; font-size: 12px; }
    .price-row b { color: var(--green); text-align: right; }.price-bar { height: 10px; overflow: hidden; border-radius: 99px; background: #d5dfd2; }.price-bar span { display: block; height: 100%; border-radius: inherit; background: #92a88e; }.price-row.ours .price-bar span { background: var(--green); }.price-row.ours { font-weight: 800; color: var(--green); }
    .kit-price-compare p { margin: 17px 0 0; color: #637467; font-size: 11px; line-height: 1.55; }.kit-price-compare small { display: block; margin-top: 9px; color: #77857b; font-size: 10px; }
    @media (max-width: 600px) { .price-row { grid-template-columns: 1fr 1.3fr 40px; gap: 8px; } }

    .visual-caption {
      color: #fff;
      text-shadow: 0 1px 3px #0008;
    }

    .kit-marketplace-art {
      isolation: isolate;
      height: auto;
      aspect-ratio: 16 / 9;
      place-items: start;
    }

    .kit-marketplace-art::before {
      display: none;
    }

    .kit-marketplace-art .kit-tag {
      position: absolute;
      top: 16px;
      left: 16px;
      z-index: 2;
      background: var(--green);
      color: #fff;
    }

    .kits-banner { padding: 0; background: #e8efe6; color: var(--green); }
    .kits-banner h1 em { color: inherit; }
    .kits-banner p { color: #5c7062; }
    .kits-banner .page-banner-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(360px, .85fr); align-items: center; gap: 42px; }
    .kits-banner-copy { padding: 76px 0 80px 50px; }
    .kits-banner-image { display: block; width: 100%; max-width: 540px; height: auto; justify-self: end; align-self: stretch; object-fit: contain; }
    @media (max-width: 760px) { .kits-banner .page-banner-row { grid-template-columns: 1fr; }.kits-banner-copy { padding: 60px 0; }.kits-banner-image { display: none; } }
  `],
  template: `
    <div class="page-banner kits-banner">
      <div class="container">
        <div class="page-banner-row">
          <div class="kits-banner-copy"><h1>Good gear.<br><em>Fresh start.</em></h1><p>Three thoughtful ways to stock your first kitchen.</p></div>
          <img class="kits-banner-image" src="/images/Moving-bro.svg" alt="Student moving kitchen essentials">
        </div>
      </div>
    </div>
    <section class="kits-section container">
      <div id="starter-kits-heading" class="section-heading kits-heading">
        <div><h2>Start with what<br><em>you need.</em></h2></div>
      </div>
      <section class="kit-price-compare" aria-labelledby="price-comparison-title"><h3 id="price-comparison-title">Everything you need, for less</h3><div class="price-row ours"><span>Dish Dash Dosh Complete Kitchen Kit</span><div class="price-bar"><span style="width:35.4%"></span></div><b>£35</b></div><div class="price-row"><span>UniKitOut Essential Kitchen Kit</span><div class="price-bar"><span style="width:100%"></span></div><b>£99+</b></div><p><strong>About 65% less than UniKitOut's Essential Kitchen Kit.</strong></p><small>Kit contents, quantities and product condition differ between providers. This does not imply Dish Dash Dosh is cheaper than every competitor.</small></section>
      <div class="kits-grid">
        @for (kit of data.kits; track kit.id) {
          <article class="kit-card">
            <div class="kit-visual" [class]="'kit-visual ' + kit.tone">
              <img class="kit-photo" [src]="kit.image" [alt]="kit.imageAlt" loading="lazy">
              <div class="kit-tag">{{ kit.label }}</div>
            </div>
            <div class="kit-body">
              <div class="kit-title-row"><div><h3>{{ kit.name }}</h3><p>{{ kit.summary }}</p></div><strong>£{{ kit.price }}</strong></div>
              <app-impact-badge />
              <div class="kit-includes">
                <span>WHAT'S INCLUDED</span>
                <ul>@for (item of kit.contents; track item) { <li>{{ item }}</li> }</ul>
                <p class="kit-contents-note">Exact items and quantities are confirmed before ordering.</p>
              </div>
              <div class="kit-bottom">
                <button type="button" class="impact-code" (click)="impactOpen.set(impactOpen() === kit.id ? null : kit.id)" [attr.aria-expanded]="impactOpen() === kit.id" title="View circular impact story">
                  <span class="qr-art" aria-hidden="true">▞▚<br>▚▞</span><small>CIRCULAR<br>IMPACT CODE ↗</small>
                </button>
                
              </div>
              @if (impactOpen() === kit.id) {
                <div class="impact-story"><strong>Every item gets another chapter.</strong><p>Collected on campus, cleaned and checked, then packed for a new student room. A scannable item history is planned for the live service.</p></div>
              }
              <div class="kit-actions">
                <button type="button" class="button button-dark" (click)="checkoutToHalls(kit.id)">Add &amp; deliver to halls ↗</button>
                <button type="button" class="button kit-cart-button" [class.in-cart]="cart.hasKit(kit.id)" (click)="toggleCart(kit.id)" [attr.aria-pressed]="cart.hasKit(kit.id)">{{ cart.hasKit(kit.id) ? 'In cart ✓' : 'Add to cart, home delivery' }}</button>
              </div>
            </div>
          </article>
        }
        <a class="kit-marketplace-card" routerLink="/marketplace" fragment="marketplace-heading" aria-label="Explore the campus marketplace">
          <div class="kit-marketplace-art"><img class="kit-photo" src="/images/marketplace.jpeg" alt="Pre-loved marketplace finds with price tags, including a kettle, books, a lava lamp and badminton rackets, on a kitchen table" loading="lazy"><span class="kit-tag">CAMPUS MARKETPLACE</span></div>
          <div class="kit-marketplace-copy"><span class="eyebrow">BEYOND THE KITS</span><h3>Explore the<br><em>marketplace.</em></h3><p>Find individual pre-loved pieces with their own stories, from useful room essentials to unexpected campus treasures.</p><span class="marketplace-cta">Shop marketplace <span aria-hidden="true">↗</span></span></div>
        </a>
      </div>
    </section>
    <section class="promise-band"><div class="container promise-grid"><div><span>✓</span><strong>Cleaned and checked</strong><p>Ready for a confident fresh start.</p></div><div><span>⌂</span><strong>Delivered to your room</strong><p>There before your first move-in day.</p></div><div><span>◎</span><strong>A circular story</strong><p>See the difference your choice makes.</p></div></div></section>
  `
})
export class KitsComponent {
  data = inject(DatasetService);
  cart = inject(CartService);
  private router = inject(Router);
  impactOpen = signal<string | null>(null);
  toggleCart(id: string): void {
    if (this.cart.hasKit(id)) this.cart.removeKit(id); else this.cart.addKit(id);
  }
  checkoutToHalls(id: string): void { this.cart.addKit(id); this.router.navigate(['/checkout'], { queryParams: { delivery: 'halls' } }); }
}
