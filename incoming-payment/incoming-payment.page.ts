import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import { PageBase } from 'src/app/page-base';
import { BANK_IncomingPaymentProvider, BRA_BranchProvider } from 'src/app/services/static/services.service';
import { Location } from '@angular/common';
import { SortConfig } from 'src/app/interfaces/options-interface';

@Component({
	selector: 'app-incoming-payment',
	templateUrl: 'incoming-payment.page.html',
	styleUrls: ['incoming-payment.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class IncomingPaymentPage extends PageBase {
	statusList: { Code?: string; Color?: string; Name?: string }[] = [];
	constructor(
		public pageProvider: BANK_IncomingPaymentProvider,
		public branchProvider: BRA_BranchProvider,
		public modalController: ModalController,
		public popoverCtrl: PopoverController,
		public alertCtrl: AlertController,
		public loadingController: LoadingController,
		public env: EnvService,
		public navCtrl: NavController,
		public location: Location
	) {
		super();
	}

	preLoadData(event?: any): void {
		let sorted: SortConfig[] = [{ Dimension: 'Id', Order: 'DESC' }];
		this.pageConfig.sort = sorted;

		Promise.all([this.env.getStatus('PaymentStatus')]).then((values: any) => {
			if (values.length) {
				this.statusList = values[0].filter((d) => d.Code != 'PaymentStatus');
			}
			super.preLoadData(event);
		});
	}
}
