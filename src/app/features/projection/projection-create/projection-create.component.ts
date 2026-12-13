import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProjectionCreate } from 'src/app/core/_models/projection';
import { ProjectionFormComponent } from '../projection-form/projection-form.component';
import { ProjectionCreateFacadeService } from './projection-create.service';

@Component({
  selector: 'app-projection-create',
  templateUrl: './projection-create.component.html',
  styleUrls: ['./projection-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectionCreateFacadeService],
  imports: [ProjectionFormComponent],
})
export class ProjectionCreateComponent {
  private readonly service = inject(ProjectionCreateFacadeService);

  protected readonly cinemaOptions = toSignal(this.service.cinemaOptions$, {
    initialValue: [],
  });
  protected readonly auditoriums = toSignal(this.service.auditoriums$, {
    initialValue: [],
  });
  protected readonly eventOptions = toSignal(this.service.eventOptions$, {
    initialValue: [],
  });

  create(projection: ProjectionCreate) {
    this.service.create(projection);
  }
}
