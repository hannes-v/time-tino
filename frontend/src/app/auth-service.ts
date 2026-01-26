import { Injectable, type Signal, signal } from "@angular/core";
import type { Observable } from "rxjs";

@Injectable({
	providedIn: "root",
})
export class AuthService {
	private readonly apiUrl = "https://api.example.com/auth";
	public currentUser: Signal<any> = signal(null);

	public getAccessToken(): string | null {
		return this.currentUser()?.accessToken || null;
	}

	//login(username: string, password: string): Observable<any> {}

	logout(): void {}
}
