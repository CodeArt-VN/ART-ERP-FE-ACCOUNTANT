import { BANK_IncomingPaymentService } from './bank-incoming-payment.service';

describe('BANK_IncomingPaymentService', () => {
	it('getEDCCConnection uses GetEDCCConnection action', async () => {
		const svc = Object.create(BANK_IncomingPaymentService.prototype) as BANK_IncomingPaymentService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve([]));
		await svc.getEDCCConnection();
		expect(svc.runAction).toHaveBeenCalledWith('GET', 'GetEDCCConnection', {});
	});
});