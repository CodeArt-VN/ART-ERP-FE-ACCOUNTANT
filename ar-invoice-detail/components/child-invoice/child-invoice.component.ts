import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import { PageBase } from 'src/app/page-base';
import { AC_ARInvoiceProvider } from 'src/app/services/static/services.service';
import { Location } from '@angular/common';
import { EInvoiceService } from 'src/app/services/custom/einvoice.service';
import { SYS_ConfigService } from 'src/app/services/custom/system-config.service';

@Component({
	selector: 'app-child-invoice',
	templateUrl: 'child-invoice.component.html',
	styleUrls: ['child-invoice.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class ChildInvoiceComponent extends PageBase {
	@Input() canEdit;

	@Input() set IDParent(value) {
		this.query.IDParent = value;
		super.loadData();
		console.log(value);
	}
	@Input() set showSearch(value) {
		this.pageConfig.isShowSearch = value;
	}

	@Output() onUpdate = new EventEmitter();

	constructor(
		public pageProvider: AC_ARInvoiceProvider,
		public arInvoiceProvider: EInvoiceService,
		public modalController: ModalController,
		public popoverCtrl: PopoverController,
		public alertCtrl: AlertController,
		public loadingController: LoadingController,
		public env: EnvService,
		public navCtrl: NavController,
		public location: Location,
		public sysConfigService: SYS_ConfigService
	) {
		super();
	}

	loadData(event?: any): void {
		Promise.all([this.sysConfigService.getConfig(this.env.selectedBranch, ['ARIsShowSOCode', 'ARIsShowBillNo', 'ARIsShowBranch'])]).then((values: any) => {
			if (values[0]) {
				this.pageConfig = {
					...this.pageConfig,
					...values[0],
				};
			}
		});

		this.pageConfig.canEdit = this.canEdit;
		if (this.query.IDParent) super.loadData(event);
		else super.loadedData(event);
	}

	isAllChecked = false;
	toggleSelectAll() {
		this.items.forEach((i) => (i.checked = this.isAllChecked));
	}

	addARInvoice() {
		this.env.showMessage('Add A/R invoice function will be coming soon!');
		//this.onUpdate.emit();
	}

	removeRow(row) {
		this.isAllChecked = false;
		for (let i = 0; i < this.items.length; i++) {
			this.items[i].checked = this.isAllChecked;
		}
		row.checked = true;
		this.removeAllSelectedRows();
	}

	removeAllSelectedRows() {
		this.selectedItems = this.items.filter((d) => d.checked == true);

		if (this.selectedItems.length > 0) {
			this.env
				.showPrompt(
					'Are you sure you want to remove these invoices from the merged invoice? (This cannot be undone; removed invoices will return to Approved status)',
					null,
					{ code: 'Remove {value} selected invoice?', value: { value: this.selectedItems.length } }
				)
				.then((_) => {
					let ids = this.selectedItems.map((m) => m.Id);

					this.arInvoiceProvider.RollbackMergedARInvoice({ Ids: ids }).then((resp: any) => {
						if (resp == 'empty') {
							this.env.showMessage('Invoice to remove was not found. Please check again', 'warning');
						} else if (resp == 'parent_empty') {
							this.env.showMessage('Merged invoice not found for removal. Please check again', 'warning');
						} else if (resp == '') {
							this.env.showMessage('Invoice removed successfully!', 'success');
						} else {
							this.env.showMessage(resp + 'Please notify the administrator!', 'danger');
						}

						this.submitAttempt = false;
						this.refresh();
						this.isAllChecked = false;
					});
				})
				.catch((_) => {});
		}
	}
}
