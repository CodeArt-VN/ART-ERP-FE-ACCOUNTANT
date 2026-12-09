import { Injectable } from '@angular/core';
import { BANK_IncomingPaymentProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class BANK_IncomingPaymentService extends BANK_IncomingPaymentProvider {
	getAnItemIncomingPayment(query: any) {
		return this.runAction('GET', 'GetAnItemIncomingPayment/', query);
	}

	postIncomingPayment(submitItem: any) {
		return this.runAction('POST', 'PostIncomingPayment', submitItem);
	}

	getEDCCConnection() {
		return this.runAction('GET', 'GetEDCCConnection', {});
	}

	postEDCCSale(payment: any) {
		return this.runAction('POST', 'PostEDCCSale', payment);
	}

	checkPaymentResult(IDPayment: number) {
		return this.runAction('GET', 'CheckPaymentResult', { IDPayment });
	}

	/** Detail list by sale order (BANK/IncomingPaymentDetail controller). */
	listBySaleOrder(query: { IDSaleOrder: number | string }) {
		return this.commonService.connect('GET', 'BANK/IncomingPaymentDetail', query).toPromise();
	}
}