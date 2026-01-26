import { Component, inject, type Signal, signal } from "@angular/core";
import {
	Router,
	RouterLink,
	RouterLinkWithHref,
	RouterOutlet,
} from "@angular/router";
// biome-ignore lint/style/useImportType: <explanation>
import { MockItemService } from "./core/providers/MockItemService";
// biome-ignore lint/style/useImportType: <explanation>
import { Listentry } from "./features/listentry/listentry";
import { Tagselector } from "./features/tagselector/tagselector";
import { Timeinput } from "./features/timeinput/timeinput";
import { Loginbar } from "./shared/components/loginbar/loginbar";
import { Overlay } from "./shared/components/overlay/overlay";
import type { Item } from "./shared/models/Item";

@Component({
	selector: "app-root",
	imports: [RouterOutlet, Listentry, Timeinput, Loginbar],
	templateUrl: "./app.html",
	styleUrls: [],
})
export class App {
	protected readonly title = signal("time-tino");
	router = inject(Router);

	itemService = inject(MockItemService);

	allItems = this.itemService.items; // -> Signal<Item[]>

	openMoal() {
		console.log("Opening modal");
		this.router.navigate([{ outlets: { modal: ["modal/add-friend"] } }]);
	}

	closethatDialog() {
		console.log("Closing dialog");
		this.router.navigate(["/"]);
	}
}
