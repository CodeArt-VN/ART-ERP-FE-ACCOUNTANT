import { BANK_OutgoingPaymentService } from './bank-outgoing-payment.service';

describe('BANK_OutgoingPaymentService', () => {
	it('markAsPaid uses MarkAsPaid action', async () => {
		const svc = Object.create(BANK_OutgoingPaymentService.prototype) as BANK_OutgoingPaymentService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve([]));
		await svc.markAsPaid([1, 2]);
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'MarkAsPaid', [1, 2]);
	});

	it('postFromSource uses PostFromSource action', async () => {
		const svc = Object.create(BANK_OutgoingPaymentService.prototype) as BANK_OutgoingPaymentService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve({ Id: 9 }));
		const body = { Id: 0 };
		await svc.postFromSource(body);
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'PostFromSource', body);
	});
});