import { Component, type Signal, signal } from "@angular/core";

@Component({
	selector: "app-loginbar",
	imports: [],
	templateUrl: "./loginbar.html",
	styleUrl: "./loginbar.css",
})
export class Loginbar {
	loggedIn: Signal<boolean> = signal(false);
}
