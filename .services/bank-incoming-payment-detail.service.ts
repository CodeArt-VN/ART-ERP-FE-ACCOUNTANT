import { Injectable } from '@angular/core';
import { BANK_IncomingPaymentDetailProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class BANK_IncomingPaymentDetailService extends BANK_IncomingPaymentDetailProvider {
	readBySaleOrder(query: { IDSaleOrder: number | string }) {
		return this.commonService.connect('GET', 'BANK/IncomingPaymentDetail', query).toPromise();
	}
}