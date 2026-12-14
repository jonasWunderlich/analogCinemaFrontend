import { Injectable, inject } from '@angular/core';
import { ProjectionCreate } from 'src/app/core/_models/projection';
import { ProjectionService } from '../projection.service';

@Injectable()
export class ProjectionCreateFacadeService {
  private readonly common = inject(ProjectionService);

  readonly cinemaOptions$ = this.common.cinemaOptions$;
  readonly auditoriums$ = this.common.auditoriums$;
  readonly eventOptions$ = this.common.eventOptions$;

  create(projection: ProjectionCreate): void {
    this.common.create(projection);
  }
}
