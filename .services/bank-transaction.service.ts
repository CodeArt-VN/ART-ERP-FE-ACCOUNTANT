import { Injectable } from '@angular/core';
import { BANK_TransactionProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class BANK_TransactionService extends BANK_TransactionProvider {
	assignBranchAndContact(obj: { Ids: number[]; IDBranch: number; IDContact: number }) {
		return this.runAction('PUT', 'AssignBranchAndContact', obj);
	}

	findMatchingCriteria(obj: { Ids: number[] }) {
		return this.runAction('PUT', 'FindMatchingCriteria', obj);
	}

	importMBTransaction(file: File) {
		return this.commonService.import(
			{
				postImport: {
					method: 'UPLOAD',
					url: () => 'BANK/Transaction/ImportMBTransaction/',
				},
			},
			file
		);
	}
}