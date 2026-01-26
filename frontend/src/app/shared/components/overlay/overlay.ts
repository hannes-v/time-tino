import { JsonPipe } from "@angular/common";
import {
	Component,
	type ElementRef,
	effect,
	inject,
	input,
	type OnDestroy,
	type Signal,
	viewChild,
} from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, Router } from "@angular/router";
import { catchError, type Observable, of, switchMap } from "rxjs";
import { MockItemService } from "../../../core/providers/MockItemService";
// biome-ignore lint/style/useImportType: <explanation>
import { PythonItemService } from "../../../core/providers/PythonItemService";
import type { Item } from "../../models/Item";

@Component({
	selector: "app-overlay",
	standalone: true,
	imports: [JsonPipe],
	templateUrl: "./overlay.html",
	styleUrls: [],
})
export class Overlay implements OnDestroy {
	// Services
	private itemService = inject(MockItemService);
	private router = inject(Router);

	// Inputs
	readonly id = input<number | null>(null);
	readonly dialogTitle = input<string>("Item Dialog");

	private dialogEl = viewChild<ElementRef<HTMLDialogElement>>("appDialog");

	readonly item: Signal<Item | null> = toSignal(
		toObservable(this.id).pipe(
			switchMap((id) => (id ? this.itemService.getItemById(+id) : of(null))),
			catchError((err) => {
				console.error("Fehler beim Laden:", err);
				return of(null);
			}),
		),
		{ initialValue: null },
	);

	constructor() {
		// Ein Effekt reagiert automatisch, wenn das dialogEl verfügbar ist
		effect(() => {
			const el = this.dialogEl()?.nativeElement;
			if (el) {
				el.showModal();
			}
		});

		console.log("Overlay initialized with id:", this.id());
		console.log("Overlay initialized with item:", this.item());
	}

	getTags() {
		return ["work", "exercise", "leisure", "other"];
	}

	onDelete() {
		const currentItem = this.item();
		if (currentItem) {
			this.itemService.deleteItem(currentItem);
			this.onClose();
		}
	}
	onSave() {
		const currentItem = this.item();
		if (currentItem) {
			this.itemService.updateItem(currentItem);
			this.onClose();
		}
	}

	onClose() {
		this.dialogEl()?.nativeElement.close();
		this.router.navigate(["/"]);
	}

	ngOnDestroy(): void {
		this.dialogEl()?.nativeElement.close();
		this.router.navigate(["/"]);
	}
}
