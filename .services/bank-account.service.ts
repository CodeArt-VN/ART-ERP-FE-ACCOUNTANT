import { Injectable } from '@angular/core';
import { BANK_AccountProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class BANK_AccountService extends BANK_AccountProvider {
	getCollectionSchedule(query: { Id: number }) {
		return this.runAction('GET', 'GetCollectionSchedule', query);
	}
}