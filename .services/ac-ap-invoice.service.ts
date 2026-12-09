import { Injectable } from '@angular/core';
import { AC_APInvoiceProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class AC_APInvoiceService extends AC_APInvoiceProvider {
	getPaymentHistory(query: any) {
		return this.runAction('GET', 'GetPaymentHistory/', query);
	}

	copyFromSource(query: any) {
		return this.runAction('GET', 'CopyFromSource', query);
	}

	getAPInvoicesDebt(query: any) {
		return this.runAction('GET', 'GetAPInvoicesDebt/', query);
	}
}