import { Injectable, signal } from "@angular/core";
import { BehaviorSubject, delay, map, type Observable, of } from "rxjs";
import type { Item } from "../../shared/models/Item";
import type { ItemServiceModel } from "./ItemService.model";

@Injectable({ providedIn: "root" })
export class MockItemService implements ItemServiceModel {
	// Lokaler State für die Mock-Daten
	private _items = signal<Item[]>([]);
	readonly items = this._items.asReadonly();

	constructor() {
		// Initial laden
		this._items.set([
			{ id: 1, tag: "Arbeit", startedAt: Date.now() - 3600000 }, // vor 1 Std
			{ id: 2, tag: "Lernen", startedAt: Date.now() - 1800000 }, // vor 30 Min
		]);
	}

	getItemById(id: number): Observable<Item> {
		const item = this._items().find((i) => i.id === id);
		if (item) {
			return of(item).pipe(delay(200));
		}
		throw new Error(`Item mit ID ${id} nicht gefunden.`);
	}

	getItems(): Observable<Item[]> {
		return of(this._items()).pipe(delay(200));
	}

	/**
	 * Simuliert das Erstellen. Erzeugt eine ID und setzt den Start-Timestamp.
	 */
	createItem(tag: string): Observable<Item> {
		console.log("MockItemService: Creating item with tag:", tag);
		const newItem: Item = {
			id: Math.floor(Math.random() * 10000),
			tag: tag,
			startedAt: Date.now(),
		};
		this._items.update((items) => [...items, newItem]);
		return of(newItem).pipe(delay(400));
	}

	/**
	 * Simuliert ein Update (z.B. wenn endTime gesetzt wird).
	 */
	updateItem(item: Item): Observable<Item> {
		const index = this._items().findIndex((i) => i.id === item.id);
		if (index !== -1) {
			this._items.update((items) => {
				const updatedItems = [...items];
				updatedItems[index] = { ...item };
				return updatedItems;
			});
			return of(item).pipe(delay(300));
		}
		throw new Error(`Item mit ID ${item.id} nicht gefunden.`);
	}

	/**
	 * Simuliert das Löschen und gibt true zurück, wenn das Item existierte (Status 204 Simulation).
	 */
	deleteItem(item: Item): Observable<boolean> {
		const initialLength = this._items().length;
		this._items.update((items) => items.filter((i) => i.id !== item.id));

		// Return true if something was deleted (simulates 204)
		const success = this._items().length < initialLength;
		return of(success).pipe(delay(300));
	}
}
