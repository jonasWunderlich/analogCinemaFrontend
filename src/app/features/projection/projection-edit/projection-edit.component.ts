import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { Projection, ProjectionCreate } from 'src/app/core/_models/projection';
import { ProjectionFormComponent } from '../projection-form/projection-form.component';
import { ProjectionEditService } from './projection-edit.service';

@Component({
  selector: 'app-projection-edit',
  templateUrl: './projection-edit.component.html',
  styleUrls: ['./projection-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectionEditService],
  imports: [ProjectionFormComponent, PushPipe],
})
export class ProjectionEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(ProjectionEditService);

  protected readonly cinemaOptions = toSignal(this.service.cinemaOptions$, {
    initialValue: [],
  });
  protected readonly auditoriums = toSignal(this.service.auditoriums$, {
    initialValue: [],
  });
  protected readonly eventOptions = toSignal(this.service.eventOptions$, {
    initialValue: [],
  });

  projection$ = this.service.activeProjection$;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.service.setActiveId(params['id']);
    });
  }

  update(item: ProjectionCreate) {
    this.service.update(item);
  }

  delete(projection: Projection) {
    this.service.delete(projection.id);
  }
}
