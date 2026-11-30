import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-universities',
  standalone: true,
  imports: [RouterLink],
  styles: [`
    .universities-banner { padding: 0; background: #e8efe6; color: var(--green); }
    .universities-banner h1 em { color: inherit; }
    .universities-banner h1 { font-size: clamp(3.8rem, 5vw, 5.7rem); }
    @media (min-width: 1051px) { .universities-banner h1 { white-space: nowrap; } }
    .universities-banner p { color: #5c7062; }
    .universities-banner .page-banner-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(360px, .85fr); align-items: center; gap: 42px; }
    .university-hero-copy { padding: 76px 0 80px; }
    .university-hero-image { width: 100%; max-width: 540px; height: auto; justify-self: end; align-self: stretch; object-fit: contain; }
    .assurance-visual { padding: 32px; }
    .assurance-illustration { display: block; width: 100%; max-width: 500px; height: auto; }
    .financial-section { padding: 72px 0; background: #f2f5f0; }.financial-section h2 { max-width: 760px; color: var(--green); font-size: clamp(2.4rem, 4.5vw, 4.5rem); margin: 0 0 18px; }.projection-note { max-width: 720px; color: #66786b; font-size: 13px; line-height: 1.65; }
    .projection-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 24px; margin-top: 30px; }.projection-card, .calculator-card { border: 1px solid #d6e0d4; border-radius: 6px; background: #fff; padding: 26px; }.projection-card h3, .calculator-card h3 { color: var(--green); font-size: 20px; margin: 0 0 20px; }
    .cost-bar-row { display: grid; grid-template-columns: 145px 1fr 65px; align-items: center; gap: 10px; margin: 14px 0; color: #516555; font-size: 11px; }.cost-bar { height: 12px; background: #e4eae2; border-radius: 99px; overflow: hidden; }.cost-bar span { display: block; height: 100%; border-radius: inherit; background: #a8ba9f; }.cost-bar .baseline { background: #718a74; }.cost-bar .projected { background: #c88a3b; }.cost-bar-row b { color: var(--green); text-align: right; }
    .savings-figures { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 25px; }.savings-figures div { padding: 17px; background: #e8f0e5; border-radius: 4px; }.savings-figures strong { display: block; color: var(--green); font: 800 28px/1 Manrope, sans-serif; letter-spacing: -.06em; }.savings-figures span { display: block; margin-top: 6px; color: #607262; font-size: 10px; line-height: 1.4; }
    .calculator-fields { display: grid; gap: 13px; }.calculator-fields label { color: #516555; font-size: 11px; font-weight: 800; }.calculator-fields input { display: block; width: 100%; margin-top: 5px; border: 1px solid #d7e0d5; border-radius: 3px; padding: 11px; color: var(--green); font: inherit; }.calculator-results { margin-top: 20px; padding: 16px; background: #f1f5ef; }.calculator-results div { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid #dce5d9; color: #5d7060; font-size: 11px; }.calculator-results div:last-child { border: 0; }.calculator-results strong { color: var(--green); text-align: right; }.calculator-card small { display: block; margin-top: 13px; color: #758477; font-size: 10px; line-height: 1.5; }
    @media (max-width: 760px) { .projection-grid { grid-template-columns: 1fr; }.cost-bar-row { grid-template-columns: 125px 1fr 55px; }.financial-section { padding: 48px 0; } }
    @media (max-width: 760px) { .universities-banner .page-banner-row { grid-template-columns: 1fr; }.university-hero-image { display: none; } }
  `],
  template: `
    <section class="page-banner universities-banner"><div class="container">
      <div class="page-banner-row"><div class="university-hero-copy"><h1>Make move-out<br><em>move things forward.</em></h1><p>A circular route for useful student essentials, from collection to a confident new arrival.</p><a routerLink="/dashboard" class="button button-gold university-hero-button">Explore the dashboard demo ↗</a></div><img class="university-hero-image" src="/images/Humanitarian%20Help-pana%20(1).svg" alt="People helping with a university reuse collection"></div>
    </div></section>
    <section class="university-intro container"><div class="university-intro-grid"><h2>A better handover<br><em>for every term.</em></h2><p>Accommodation teams handle a predictable surge of useful items at move-out, while new students need affordable essentials at move-in. Dish Dash Dosh connects those moments through collection, careful checking, and planned delivery.</p></div></section>
    <section class="university-process"><div class="container"><h2>One joined-up<br><em>campus cycle.</em></h2><div class="university-process-grid"><article><div class="process-symbol">⌂</div><h3>Make giving back easy.</h3><p>Set up clear collection points when residents leave, so reusable essentials can be logged for another life.</p></article><article><div class="process-symbol">✓</div><h3>Check every handover.</h3><p>Sort and clean suitable items, with relevant condition and safety information captured along the way.</p></article><article><div class="process-symbol">◎</div><h3>Welcome students in.</h3><p>Offer Dinnerware and Kitchenware Kits with delivery options that fit the accommodation move-in plan.</p></article></div></div></section>
    <section class="financial-section"><div class="container"><h2>Less waste. Less workload. Lower costs.</h2><p class="projection-note">Illustrative University of Bath pilot financial projections based on estimated operational costs. These are not achieved savings or confirmed quotations.</p><div class="projection-grid"><article class="projection-card"><h3>Illustrative Bath pilot</h3><div class="cost-bar-row"><span>Existing scheme</span><div class="cost-bar"><span class="baseline" style="width:100%"></span></div><b>£10,700</b></div><div class="cost-bar-row"><span>Conservative pilot</span><div class="cost-bar"><span class="projected" style="width:70%"></span></div><b>£7,500</b></div><div class="cost-bar-row"><span>Higher-donation pilot</span><div class="cost-bar"><span class="projected" style="width:54%"></span></div><b>£5,800</b></div><div class="savings-figures"><div><strong>£3,200–£4,900</strong><span>Potential annual savings</span></div><div><strong>30–46%</strong><span>Estimated cost reduction</span></div></div></article><aside class="calculator-card"><h3>University pricing calculator</h3><div class="calculator-fields"><label>Accommodation beds<input type="number" min="0" [value]="beds()" (input)="beds.set(+$any($event.target).value || 0)"></label><label>Current annual reuse spend (£)<input type="number" min="0" [value]="currentSpend()" (input)="currentSpend.set(+$any($event.target).value || 0)"></label></div><div class="calculator-results"><div><span>Indicative annual service fee</span><strong>£{{ serviceFee() }}</strong></div><div><span>{{ differenceLabel() }}</span><strong>£{{ absoluteDifference() }}</strong></div>@if (currentSpend() > 0) {<div><span>Cost difference</span><strong>{{ percentDifference() }}%</strong></div>}</div><small>National pricing model: £2 per accommodation bed annually. This is separate from the illustrative Bath pilot break-even estimates.</small></aside></div></div></section>
    <section class="university-assurance container"><div class="assurance-visual"><img class="assurance-illustration" src="/images/Moving-amico.svg" alt="Student moving reusable household essentials"></div><div class="assurance-copy"><h2>See the care<br><em>behind the numbers.</em></h2><p>The partner dashboard concept brings collection phases, impact estimates, and audit records into one place. It is designed to help accommodation teams follow progress through the term.</p><ul><li>Collection and delivery timeline</li><li>Illustrative reuse metrics</li><li>Check and compliance record previews</li></ul><a routerLink="/dashboard" class="button button-dark">View dashboard demo ↗</a><small>Dashboard figures and records are illustrative concept data.</small></div></section>
  `
})
export class UniversitiesComponent {
  beds = signal(500);
  currentSpend = signal(10_700);
  serviceFee = computed(() => this.beds() * 2);
  difference = computed(() => this.currentSpend() - this.serviceFee());
  absoluteDifference = computed(() => Math.abs(this.difference()).toLocaleString('en-GB'));
  differenceLabel = computed(() => this.difference() >= 0 ? 'Potential annual savings' : 'Additional annual expenditure');
  percentDifference = computed(() => this.currentSpend() > 0 ? Math.round(Math.abs(this.difference()) / this.currentSpend() * 100) : 0);
}
