import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable, inject, type Signal, signal } from "@angular/core";
import { type Observable, tap } from "rxjs";

@Injectable({
	providedIn: "root",
})
export class AuthService {
	private readonly apiUrl = "http://127.0.0.1:8080";
	public currentUser: Signal<any> = signal(null);

	private http = inject(HttpClient);
	public getAccessToken(): string | null {
		return localStorage.getItem("access_token");
	}

	login(credentials: any): Observable<any> {
		const body = new HttpParams()
			.set("username", credentials.username)
			.set("password", credentials.password);

		const headers = new HttpHeaders({
			"Content-Type": "application/x-www-form-urlencoded",
		});

		return this.http
			.post(`${this.apiUrl}/token`, body.toString(), { headers })
			.pipe(
				tap((response: any) => {
					localStorage.setItem("access_token", response.access_token);
				}),
			);
	}

	logout(): void {
		localStorage.removeItem("access_token");
	}
}
