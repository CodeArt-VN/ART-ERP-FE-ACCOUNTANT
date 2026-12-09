import { Injectable } from '@angular/core';
import { AC_PostingPeriodProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class AC_PostingPeriodService extends AC_PostingPeriodProvider {
	changeStatus(postDTO: { Ids: number[]; Status: string }) {
		return this.runAction('PUT', 'ChangeStatus/', postDTO);
	}
}