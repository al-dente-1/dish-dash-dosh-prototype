import { Component } from '@angular/core';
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
    @media (max-width: 760px) { .universities-banner .page-banner-row { grid-template-columns: 1fr; }.university-hero-image { display: none; } }
  `],
  template: `
    <section class="page-banner universities-banner"><div class="container">
      <div class="page-banner-row"><div class="university-hero-copy"><h1>Make move-out<br><em>move things forward.</em></h1><p>A circular route for useful student essentials, from collection to a confident new arrival.</p><a routerLink="/dashboard" class="button button-gold university-hero-button">Explore the dashboard demo ↗</a></div><img class="university-hero-image" src="/images/Humanitarian%20Help-pana%20(1).svg" alt="People helping with a university reuse collection"></div>
    </div></section>
    <section class="university-intro container"><div class="university-intro-grid"><h2>A better handover<br><em>for every term.</em></h2><p>Accommodation teams handle a predictable surge of useful items at move-out, while new students need affordable essentials at move-in. Dish Dash Dosh connects those moments through collection, careful checking, and planned delivery.</p></div></section>
    <section class="university-process"><div class="container"><h2>One joined-up<br><em>campus cycle.</em></h2><div class="university-process-grid"><article><span>01 / COLLECT</span><div class="process-symbol">⌂</div><h3>Make giving back easy.</h3><p>Set up clear collection points when residents leave, so reusable essentials can be logged for another life.</p></article><article><span>02 / CARE</span><div class="process-symbol">✓</div><h3>Check every handover.</h3><p>Sort and clean suitable items, with relevant condition and safety information captured along the way.</p></article><article><span>03 / DELIVER</span><div class="process-symbol">◎</div><h3>Welcome students in.</h3><p>Offer Dinnerware and Cookware Kits with delivery options that fit the accommodation move-in plan.</p></article></div></div></section>
    <section class="university-assurance container"><div class="assurance-visual"><img class="assurance-illustration" src="/images/Moving-amico.svg" alt="Student moving reusable household essentials"></div><div class="assurance-copy"><h2>See the care<br><em>behind the numbers.</em></h2><p>The partner dashboard concept brings collection phases, impact estimates, and audit records into one place. It is designed to help accommodation teams follow progress through the term.</p><ul><li>Collection and delivery timeline</li><li>Illustrative reuse metrics</li><li>Check and compliance record previews</li></ul><a routerLink="/dashboard" class="button button-dark">View dashboard demo ↗</a><small>Dashboard figures and records are illustrative concept data.</small></div></section>
  `
})
export class UniversitiesComponent {}
