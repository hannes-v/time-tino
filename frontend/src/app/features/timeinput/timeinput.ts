import {
	Component,
	inject,
	type OnDestroy,
	type OnInit,
	signal,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { Subject, takeUntil } from "rxjs";
import { Timer } from "../../core/providers/timer";
import { DataService } from "../../providers/DataService";

@Component({
	selector: "app-timeinput",
	standalone: true,
	imports: [FormsModule],
	templateUrl: "./timeinput.html",
	styleUrls: [],
})
export class Timeinput implements OnDestroy, OnInit {
	timer = inject(Timer);

	tags = ["work", "exercise", "leisure", "other"];
	selectedTag: string = this.tags[0];

	private destroy$ = new Subject<void>();
	selectedTagXXX = signal<string | null>(null);

	dataService = inject(DataService);

	router = inject(Router);

	ngOnDestroy(): void {
		this.destroy$.next();
		this.destroy$.complete();
		this.timer.stop();
	}

	ngOnInit(): void {
		this.dataService.data$
			.pipe(takeUntil(this.destroy$))
			.subscribe((data: any) => {
				this.selectedTagXXX.set(data.selectedTag);
				console.log("Received data in Timeinput:", data);
			});
	}

	openTagSelector(): void {
		console.log("Opening modal");
		this.router.navigate([{ outlets: { modal: ["tagselector"] } }]);
	}
}
