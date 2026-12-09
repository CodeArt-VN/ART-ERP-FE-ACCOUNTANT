import { Injectable } from '@angular/core';
import { BANK_OutgoingPaymentProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class BANK_OutgoingPaymentService extends BANK_OutgoingPaymentProvider {
	submit(ids: number[]) {
		return this.runAction('POST', 'Submit', ids);
	}

	approveOutgoingPayments(ids: number[]) {
		return this.runAction('POST', 'approve', ids);
	}

	disapproveOutgoingPayments(ids: number[]) {
		return this.runAction('POST', 'disapprove', ids);
	}

	markAsPaid(ids: number[]) {
		return this.runAction('POST', 'MarkAsPaid', ids);
	}

	postFromSource(obj: any) {
		return this.runAction('POST', 'PostFromSource', obj);
	}
}