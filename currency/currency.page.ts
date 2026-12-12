import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import { PageBase } from 'src/app/page-base';
import { BRA_BranchProvider, SYS_CurrencyProvider } from 'src/app/services/static/services.service';
import { Location } from '@angular/common';
import { CurrencyDetailPage } from '../currency-detail/currency-detail.page';

@Component({
	selector: 'app-currency',
	templateUrl: 'currency.page.html',
	styleUrls: ['currency.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class CurrencyPage extends PageBase {
	constructor(
		public pageProvider: SYS_CurrencyProvider,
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

	preLoadData(event) {
		this.query.SortBy = 'Id_desc';
		super.preLoadData(event);
	}

	add(): void {
		const newItem = {
			Id: 0,
			IsDisabled: false,
		};
		this.showModal(newItem);
	}

	async showModal(i) {
		const modal = await this.modalController.create({
			component: CurrencyDetailPage,
			componentProps: {
				id: i.Id,
				item: i,
			},
			cssClass: 'modal90',
		});
		return await modal.present();
	}
}
