import { computed, Injectable, inject, signal } from "@angular/core";
import type { Item } from "../../shared/models/Item";
import { MockItemService } from "./MockItemService";

@Injectable({
	providedIn: "root",
})
export class Timer {
	elapsedSeconds = signal<number>(0);
	private intervalId = signal<any>(null);
	private currentItem: Item | null = null;
	public isRunning = computed(() => this.intervalId() !== null);
	private itemService = inject(MockItemService);

	start(tag: string): void {
		this.itemService.createItem(tag).subscribe({
			next: (response) => {
				console.log("Timer started:", response);
				this.currentItem = response;

				this.intervalId.set(this.startDisplayTimer());
			},
			error: (err) => console.error("Backend Error:", err),
		});
	}

	startDisplayTimer(): any {
		if (this.currentItem?.startedAt) {
			const startTime = this.currentItem.startedAt;
			const tempId = setInterval(() => {
				if (startTime) {
					const now = Date.now();
					this.elapsedSeconds.set(this.timeElapsed(startTime, now));
				}
			}, 1000);
			return tempId;
		}
	}

	stopDisplayTimer(timerId: any): void {
		if (timerId) clearInterval(timerId);
	}

	stop(): void {
		if (!this.currentItem) return;
		this.stopDisplayTimer(this.intervalId());
		this.intervalId.set(null);
		this.elapsedSeconds.set(0);

		const endTime = Date.now();

		this.itemService
			.updateItem({ ...this.currentItem, endedAt: endTime })
			.subscribe({
				next: (response) => {
					console.log("Timer stopped:", response);
				},
			});
	}

	reset(): void {
		this.stop();
	}

	timeElapsed = (start: number, end: number): number => {
		if (start && end) {
			return Math.floor((end - start) / 1000);
		}
		return 0;
	};
}
