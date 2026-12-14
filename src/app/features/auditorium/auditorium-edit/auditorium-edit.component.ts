import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { Auditorium, AuditoriumCreate } from 'src/app/core/_models/auditorium';
import { AuditoriumFormComponent } from '../auditorium-form/auditorium-form.component';
import { AuditoriumEditService } from './auditorium-edit.service';

@Component({
  selector: 'app-auditorium-edit',
  templateUrl: './auditorium-edit.component.html',
  styleUrls: ['./auditorium-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AuditoriumEditService],
  imports: [AuditoriumFormComponent, PushPipe],
})
export class AuditoriumEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(AuditoriumEditService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly auditorium$ = this.service.activeAuditorium$;
  protected readonly cinemaOptions = toSignal(this.service.cinemaOptions$, {
    initialValue: [],
  });

  ngOnInit(): void {
    this.route.params
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => this.service.setActiveId(params['id']));
  }

  delete(auditorium: Auditorium) {
    this.service.delete(auditorium.id, auditorium.cinemaRef);
  }

  update(item: AuditoriumCreate) {
    this.service.update(item);
  }
}
