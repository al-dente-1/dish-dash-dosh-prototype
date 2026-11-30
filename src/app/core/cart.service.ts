import { Injectable, computed, inject, signal } from '@angular/core';
import { DatasetService } from './dataset.service';

const STORAGE_KEY = 'ddd-cart';

interface StoredCart { kitIds: string[]; listingIds: number[]; }

/**
 * Holds any starter kits and marketplace finds a student wants to buy together.
 * Marketplace finds are one-off, so each can only be in the cart once.
 */
@Injectable({ providedIn: 'root' })
export class CartService {
  private data = inject(DatasetService);
  private stored = this.load();
  readonly kitIds = signal<string[]>(this.stored.kitIds);
  readonly listingIds = signal<number[]>(this.stored.listingIds);

  readonly kits = computed(() => this.data.kits.filter(kit => this.kitIds().includes(kit.id)));
  readonly listings = computed(() => this.data.listings.filter(item => this.listingIds().includes(item.id)));
  readonly count = computed(() => this.kits().length + this.listings().length);
  readonly total = computed(() => this.kits().reduce((sum, kit) => sum + kit.price, 0) + this.listings().reduce((sum, item) => sum + item.price, 0));
  readonly isEmpty = computed(() => this.count() === 0);

  hasKit(id: string): boolean { return this.kitIds().includes(id); }

  addKit(id: string): void {
    if (this.hasKit(id) || !this.data.kits.some(kit => kit.id === id)) return;
    this.kitIds.update(ids => [...ids, id]);
    this.save();
  }

  removeKit(id: string): void {
    this.kitIds.update(ids => ids.filter(value => value !== id));
    this.save();
  }

  hasListing(id: number): boolean { return this.listingIds().includes(id); }

  addListing(id: number): void {
    if (this.hasListing(id) || !this.data.listings.some(item => item.id === id)) return;
    this.listingIds.update(ids => [...ids, id]);
    this.save();
  }

  removeListing(id: number): void {
    this.listingIds.update(ids => ids.filter(value => value !== id));
    this.save();
  }

  toggleListing(id: number): void {
    if (this.hasListing(id)) this.removeListing(id); else this.addListing(id);
  }

  clear(): void {
    this.kitIds.set([]);
    this.listingIds.set([]);
    this.save();
  }

  private load(): StoredCart {
    const empty: StoredCart = { kitIds: [], listingIds: [] };
    try {
      if (typeof localStorage === 'undefined') return empty;
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
      if (!parsed) return empty;
      return {
        kitIds: (Array.isArray(parsed.kitIds) ? parsed.kitIds : (typeof parsed.kitId === 'string' ? [parsed.kitId] : [])).filter((id: unknown) => typeof id === 'string').map((id: string) => id === 'cookware' ? 'complete' : id),
        listingIds: Array.isArray(parsed.listingIds) ? parsed.listingIds.filter((id: unknown) => typeof id === 'number') : []
      };
    } catch { return empty; }
  }

  private save(): void {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ kitIds: this.kitIds(), listingIds: this.listingIds() }));
    } catch { /* storage unavailable: cart still works for this visit */ }
  }
}
