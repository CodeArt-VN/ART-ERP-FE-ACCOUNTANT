import { Injectable } from '@angular/core';
import { AC_ARInvoiceProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class AC_ARInvoiceService extends AC_ARInvoiceProvider {
	splitSOToARInvoices(body: any) {
		return this.runAction('POST', 'SplitSOToARInvoices/', body);
	}

	splitSOToARInvoicesLower(body: any) {
		return this.runAction('POST', 'splitSOToARInvoices/', body);
	}

	splitInvoice(body: any) {
		return this.runAction('POST', 'Split/', body);
	}

	mergeInvoice(body: any) {
		return this.runAction('POST', 'Merge/', body);
	}

	approveInvoices(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'ApproveInvoices/', postDTO);
	}

	arInvoiceReport(query?: any) {
		return this.runAction('GET', 'ARInvoiceReport', query);
	}

	exportARInvoiceReport(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'AC/ARInvoice/Export',
				},
			},
			query
		);
	}

	changeStatus(postDTO: { Ids: number[]; Status?: any }) {
		return this.runAction('POST', 'ChangeStatus/', postDTO);
	}
}
