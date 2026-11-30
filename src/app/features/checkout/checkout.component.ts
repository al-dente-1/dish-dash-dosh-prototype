import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { DatasetService } from '../../core/dataset.service';

interface OrderLine { name: string; price: number; }
interface PlacedOrder { lines: OrderLine[]; total: number; address: string; delivery: string; }

/** Checkout for the cart (a kit and/or marketplace finds), delivered home or to university halls. */
@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  styles: [`
    .flow-layout { grid-template-columns: 1fr; align-items: start; gap: 28px; }
    .checkout-copy { max-width: 780px; }
    .order-card { max-width: 780px; }
    .checkout-copy h1 { font-size: clamp(3rem, 4.6vw, 4.8rem); margin: 0 0 15px; }
    .checkout-copy > p { margin-bottom: 0; }
    .add-on-carousel { margin: 24px -2px 0; padding: 17px; border: 1px solid #d8e2d6; border-radius: 6px; background: #edf3ea; }
    .add-on-heading { display:flex; justify-content:space-between; align-items:end; gap:12px; margin-bottom:12px; }
    .add-on-heading strong { font-size:13px; color:var(--green); }
    .add-on-heading span { font-size:10px; color:#62776a; }
    .add-on-track { display:flex; gap:11px; overflow-x:auto; padding:1px 2px 8px; scroll-snap-type:x proximity; }
    .add-on-card { flex:0 0 160px; scroll-snap-align:start; border:1px solid #d3dfd0; background:#fff; text-align:left; padding:0; overflow:hidden; }
    .add-on-card img { width:100%; height:88px; object-fit:cover; display:block; }
    .add-on-copy { padding:8px; } .add-on-copy strong { display:block; font-size:10px; color:var(--green); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .add-on-bottom { display:flex; align-items:center; justify-content:space-between; gap:6px; margin-top:7px; } .add-on-bottom b { font-size:11px; }
    .add-on-bottom button { border:1px solid var(--green); border-radius:3px; background:#fff; color:var(--green); padding:4px 6px; font-size:8px; font-weight:800; } .add-on-bottom button.added { border-color:#aec5ae; color:#41704b; background:#edf4eb; }
    .delivery-options { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin:14px 0 17px; } .delivery-option { border:1px solid #dbe3d8; background:#fff; color:var(--green); padding:11px 9px; text-align:left; } .delivery-option.selected { border-color:#ad8b51; background:#f9f3e6; } .delivery-option strong,.delivery-option small { display:block; } .delivery-option strong { font-size:11px; } .delivery-option small { margin-top:3px; color:#75857a; font-size:9px; line-height:1.35; }
    .checkout-cart-lines.is-scrollable { max-height: 326px; overflow-y: auto; padding-right: 6px; scrollbar-gutter: stable; }
    .checkout-cart-lines.is-scrollable { position: relative; }
    .checkout-cart-lines.is-scrollable::before, .checkout-cart-lines.is-scrollable::after { content: ''; position: sticky; z-index: 1; display: block; height: 18px; pointer-events: none; }
    .checkout-cart-lines.is-scrollable::before { top: 0; margin-bottom: -18px; background: linear-gradient(#fcfbf6, transparent); }
    .checkout-cart-lines.is-scrollable::after { bottom: 0; margin-top: -18px; background: linear-gradient(transparent, #fcfbf6); }
    @media (max-width: 760px) { .flow-layout { grid-template-columns: 1fr; } }
  `],
  template: `
    <section class="flow-page"><div class="container flow-layout">
      <div class="flow-copy checkout-copy"><h1>Check<br>out.</h1><p>Review your basket, then choose delivery.</p></div>
      <div class="order-card">
        @if (step() < 4 && cart.isEmpty()) {
          <div class="phone-content"><span class="phone-step">YOUR CART</span><h2>Your cart is empty.</h2><p>Add a starter kit or some marketplace finds to get started.</p>
            <div class="phone-actions"><a class="phone-next" routerLink="/kits">Browse starter kits <span>↗</span></a></div>
            <p class="order-switch"><a routerLink="/marketplace">Or explore the marketplace</a></p>
          </div>
        } @else {
          <div class="phone-progress"><span [class.current]="step() === 1" [class.done]="step() > 1"></span><span [class.current]="step() === 2" [class.done]="step() > 2"></span><span [class.current]="step() === 3" [class.done]="step() > 3"></span></div>
          <form [formGroup]="form" (ngSubmit)="next()">
            @if (step() === 1) {
              <div class="phone-content"><span class="phone-step">STEP 01 / 03</span><h2>Your cart.</h2><p>Everything here is delivered together, wherever you choose.</p>
                <div class="checkout-cart-lines" [class.is-scrollable]="cart.count() > 4" tabindex="0" aria-label="Cart items">
                  @for (kit of cart.kits(); track kit.id) {
                    <div class="order-line"><img class="order-kit-thumb" [src]="kit.image" [alt]="kit.imageAlt"><div class="order-kit-info"><strong>{{ kit.name }}</strong><small>Starter kit</small><button type="button" class="order-remove" (click)="cart.removeKit(kit.id)">Remove</button></div><b>£{{ kit.price }}</b></div>
                  }
                  @for (item of cart.listings(); track item.id) {
                    <div class="order-line">
                      @if (item.image) { <img class="order-kit-thumb" [src]="item.image" [alt]="item.name"> } @else { <span class="order-thumb-emoji" [class]="'order-thumb-emoji ' + item.color" aria-hidden="true">{{ item.icon }}</span> }
                      <div class="order-kit-info"><strong>{{ item.name }}</strong><small>Marketplace find</small><button type="button" class="order-remove" (click)="cart.removeListing(item.id)">Remove</button></div><b>£{{ item.price }}</b>
                    </div>
                  }
                </div>
                <div class="order-summary"><span class="order-total">Total <strong>£{{ cart.total() }}</strong></span></div>
                <section class="add-on-carousel" aria-label="Marketplace add-on suggestions"><div class="add-on-heading"><strong>Complete your room</strong><span>Suggested marketplace finds</span></div><div class="add-on-track">@for (item of suggestedItems; track item.id) {<article class="add-on-card"><img [src]="item.image" [alt]="item.name" loading="lazy"><div class="add-on-copy"><strong>{{ item.name }}</strong><div class="add-on-bottom"><b>£{{ item.price }}</b><button type="button" [class.added]="cart.hasListing(item.id)" (click)="cart.toggleListing(item.id)">{{ cart.hasListing(item.id) ? 'Added ✓' : 'Add' }}</button></div></div></article>}</div></section>
              </div>
            }
            @if (step() === 2) {
              <div class="phone-content"><span class="phone-step">STEP 02 / 03</span><h2>Where to?</h2><p>Choose the delivery option that works for you.</p>
                <div class="delivery-options" role="radiogroup" aria-label="Delivery method"><button type="button" class="delivery-option" [class.selected]="deliveryMethod() === 'home'" [attr.aria-checked]="deliveryMethod() === 'home'" role="radio" (click)="deliveryMethod.set('home')"><strong>Home delivery</strong><small>Sent to your chosen address.</small></button><button type="button" class="delivery-option" [class.selected]="deliveryMethod() === 'halls'" [attr.aria-checked]="deliveryMethod() === 'halls'" role="radio" (click)="deliveryMethod.set('halls')"><strong>University halls</strong><small>Ready for move-in at your room.</small></button></div>
                <label class="field-label">Full name<input type="text" formControlName="fullName" autocomplete="name"></label>
                @if (deliveryMethod() === 'home') {
                  <label class="field-label">Address line 1<input type="text" formControlName="line1" autocomplete="address-line1"></label><label class="field-label">Address line 2 (optional)<input type="text" formControlName="line2" autocomplete="address-line2"></label><div class="field-row"><label class="field-label">Town / city<input type="text" formControlName="city" autocomplete="address-level2"></label><label class="field-label">Postcode<input type="text" formControlName="postcode" autocomplete="postal-code"></label></div>
                } @else {
                  <label class="field-label">University<input type="text" formControlName="university"></label><label class="field-label">Accommodation / hall<input type="text" formControlName="hall" list="bath-halls" placeholder="e.g. Woodland Court"></label><datalist id="bath-halls">@for (hall of bathHalls; track hall) { <option [value]="hall"></option> }</datalist><label class="field-label">Room number<input type="text" formControlName="room" placeholder="e.g. 4B"></label>
                }
                @if (submitted() && deliveryInvalid()) { <small class="form-error">Please enter the details for your selected delivery option.</small> }
              </div>
            }
            @if (step() === 3) {
              <div class="phone-content"><span class="phone-step">STEP 03 / 03</span><h2>Check out.</h2><p>Review your order and pay.</p>
                <div class="order-summary">@for (line of cartLines(); track line.name) { <span>{{ line.name }} <strong>£{{ line.price }}</strong></span> }<span>Deliver to <strong>{{ addressText() }}</strong></span><span>Delivery <strong>{{ deliveryText() }}</strong></span><span class="order-total">Total <strong>£{{ cart.total() }}</strong></span></div>
                <small class="demo-note">Demo checkout: please don't enter real card details. Try 4242 4242 4242 4242. Nothing is charged or saved.</small>
                <label class="field-label">Name on card<input type="text" formControlName="cardName" autocomplete="off" placeholder="e.g. Alex Smith"></label>
                <label class="field-label">Card number<input type="text" formControlName="cardNumber" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242"></label>
                <div class="field-row">
                  <label class="field-label">Expiry<input type="text" formControlName="expiry" autocomplete="off" placeholder="MM/YY"></label>
                  <label class="field-label">CVC<input type="text" formControlName="cvc" inputmode="numeric" autocomplete="off" placeholder="123"></label>
                </div>
                @if (submitted() && paymentInvalid()) { <small class="form-error">Please check your card details.</small> }
              </div>
            }
            @if (step() === 4) {
              @if (placed(); as order) {
                <div class="phone-content phone-success"><div class="success-icon">✓</div><span class="phone-step">PREVIEW COMPLETE</span><h2>On its way home.</h2><p>This is a demo. No payment was taken and no order was placed.</p>
                  <div class="order-summary">@for (line of order.lines; track line.name) { <span>{{ line.name }} <strong>£{{ line.price }}</strong></span> }<span>Deliver to <strong>{{ order.address }}</strong></span><span>Delivery <strong>{{ order.delivery }}</strong></span><span class="order-total">Paid (demo) <strong>£{{ order.total }}</strong></span></div>
                  <a class="reset-link" routerLink="/marketplace">Keep browsing ↗</a>
                </div>
              }
            }
            @if (step() < 4) { <div class="phone-actions">@if (step() > 1) { <button type="button" class="back-button" (click)="back()">← Back</button> }<button class="phone-next" type="submit">{{ step() === 3 ? 'Pay £' + cart.total() : 'Continue' }} <span>↗</span></button></div> }
          </form>
        }
      </div>
    </div></section>
  `
})
export class CheckoutComponent {
  cart = inject(CartService);
  private data = inject(DatasetService);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  step = signal(1);
  submitted = signal(false);
  deliveryMethod = signal<'home' | 'halls'>('halls');
  placed = signal<PlacedOrder | null>(null);
  readonly suggestedItems = this.data.listings.filter(item => [1, 6, 13, 15].includes(item.id));
  readonly bathHalls = ['Brendon Court', 'Eastwood', 'Marlborough Court', 'Norwood House', 'Polden Court', 'Solsbury Court', 'The Quads', 'Westwood', 'Woodland Court'];
  form = this.fb.nonNullable.group({
    fullName: ['', Validators.required],
    line1: ['', Validators.required],
    line2: [''],
    city: ['', Validators.required],
    postcode: ['', [Validators.required, Validators.pattern(/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/)]],
    university: ['University of Bath', Validators.required],
    hall: ['', Validators.required],
    room: ['', Validators.required],
    cardName: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.pattern(/^[0-9 ]{12,23}$/)]],
    expiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
    cvc: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
  });

  constructor() {
    if (this.route.snapshot.queryParamMap.get('delivery') === 'halls' || this.route.snapshot.data['delivery'] === 'halls') this.deliveryMethod.set('halls');
  }

  cartLines(): OrderLine[] {
    return [...this.cart.kits().map(kit => ({ name: kit.name, price: kit.price })), ...this.cart.listings().map(item => ({ name: item.name, price: item.price }))];
  }
  addressText(): string {
    const c = this.form.controls;
    if (this.deliveryMethod() === 'halls') return `${c.room.value}, ${c.hall.value}, ${c.university.value}`;
    return [c.line1.value, c.line2.value, c.city.value, c.postcode.value.toUpperCase()].filter(Boolean).join(', ');
  }
  deliveryText(): string { return this.deliveryMethod() === 'halls' ? 'University halls delivery' : 'Home delivery'; }
  deliveryInvalid(): boolean {
    const c = this.form.controls;
    if (this.deliveryMethod() === 'halls') return c.fullName.invalid || c.university.invalid || c.hall.invalid || c.room.invalid;
    return c.fullName.invalid || c.line1.invalid || c.city.invalid || c.postcode.invalid;
  }
  paymentInvalid(): boolean {
    const c = this.form.controls;
    return c.cardName.invalid || c.cardNumber.invalid || c.expiry.invalid || c.cvc.invalid;
  }

  back(): void { this.submitted.set(false); this.step.update(value => Math.max(1, value - 1)); }
  next(): void {
    this.submitted.set(true);
    if (this.cart.isEmpty()) return;
    if (this.step() === 2 && this.deliveryInvalid()) return;
    if (this.step() === 3) {
      if (this.paymentInvalid()) return;
      this.placed.set({ lines: this.cartLines(), total: this.cart.total(), address: this.addressText(), delivery: this.deliveryText() });
      // Demo only: wipe card fields straight away and empty the cart.
      this.form.patchValue({ cardName: '', cardNumber: '', expiry: '', cvc: '' });
      this.cart.clear();
    }
    this.submitted.set(false);
    this.step.update(value => Math.min(4, value + 1));
  }
}
