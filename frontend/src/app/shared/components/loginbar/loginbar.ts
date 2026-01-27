import {
	Component,
	inject,
	type Signal,
	signal,
	type WritableSignal,
} from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../../auth-service";

@Component({
	selector: "app-loginbar",
	imports: [ReactiveFormsModule],
	templateUrl: "./loginbar.html",
	styleUrl: "./loginbar.css",
})
export class Loginbar {
	username: string = "johndoe";
	password: string = "secret";

	errorMessage: string = "";
	loggedIn: WritableSignal<boolean> = signal(false);

	formdata = new FormGroup({
		username: new FormControl(""),
		password: new FormControl(""),
	});

	constructor() {
		this.formdata.valueChanges.subscribe((value) => {
			console.log("Form data changed:", value);
		});
	}

	router = inject(Router);
	authService = inject(AuthService);
	onLogIn() {
		this.authService.login(this.formdata.getRawValue()).subscribe({
			next: () => {
				console.log("Login erfolgreich!");
				this.router.navigate(["/items"]); // Weiterleitung
				this.loggedIn.set(true);
			},
			error: (err) => {
				console.error("Login fehlgeschlagen:", err);
				this.errorMessage = "Nutzername oder Passwort falsch";
			},
		});
	}

	onLogout() {
		this.authService.logout();
		this.loggedIn.set(false);
		this.router.navigate(["/"]); // Weiterleitung zur Startseite
	}
}
