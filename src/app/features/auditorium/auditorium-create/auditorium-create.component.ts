import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { AuditoriumCreate } from 'src/app/core/_models/auditorium';
import { AuditoriumFormComponent } from '../auditorium-form/auditorium-form.component';
import { AuditoriumCreateFacadeService } from './auditorium-create.service';

@Component({
  selector: 'app-auditorium-create',
  templateUrl: './auditorium-create.component.html',
  styleUrls: ['./auditorium-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AuditoriumCreateFacadeService],
  imports: [AuditoriumFormComponent],
})
export class AuditoriumCreateComponent {
  private readonly service = inject(AuditoriumCreateFacadeService);
  private readonly route = inject(ActivatedRoute);

  protected readonly cinemaOptions = toSignal(this.service.cinemaOptions$, {
    initialValue: [],
  });

  /** `?cinema=<id>` preselects the cinema, e.g. when coming from its page. */
  protected readonly cinemaRef = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('cinema') ?? '')),
    { initialValue: '' },
  );

  create(auditorium: AuditoriumCreate) {
    this.service.create(auditorium);
  }
}
