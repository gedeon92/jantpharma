import { Component, OnInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { OuvertureComponent } from './ouverture/ouverture.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../service/api/api.service';
import { MenuItem, MessageService } from 'primeng/api';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ToastModule } from 'primeng/toast';
import { ClotureComponent } from './cloture/cloture.component';
@Component({
  selector: 'app-pv-caisse-2',
  standalone: true,
  imports: [ButtonModule, SplitButtonModule, ToastModule],
  templateUrl: './pv-caisse-2.component.html',
  styleUrl: './pv-caisse-2.component.scss',
  providers: [MessageService]
})
export class PvCaisse2Component implements OnInit {
  loading_get_caisse_pv_caisse_2 = false
  les_caisse_pv_caisse_2s: any[] = []
  actions: MenuItem[] = [
    { label: 'Clôturer la caisse', icon: 'pi pi-lock', command: (event) => this.cloturerCaisse(event) },
    { label: 'Voir', icon: 'pi pi-eye', command: () => this.view() },
    { label: 'Valider', icon: 'pi pi-check', command: () => this.validate() },
    { label: 'Vérifier', icon: 'pi pi-search', command: () => this.verify() },
    { label: 'Modifier', icon: 'pi pi-pencil', command: () => this.modify() }
  ];

  getActionsForItem(item: any): MenuItem[] {
    return this.actions.map(action => ({ ...action, data: item }));
  }


  constructor(private modalService: NgbModal, public api: ApiService, private messageService: MessageService) {

  }
  ngOnInit(): void {
    this.get_caisse_pv_caisse_2()
  }
  get_caisse_pv_caisse_2() {
    this.loading_get_caisse_pv_caisse_2 = true;
    this.api.taf_post("caisse_pv_caisse_2/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_caisse_pv_caisse_2s = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse_2. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_pv_caisse_2 a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_caisse_pv_caisse_2 = false;
    }, (error: any) => {
      this.loading_get_caisse_pv_caisse_2 = false;
    })
  }
  openModal_add_caisse_pv_caisse_2() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(OuvertureComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_pv_caisse_2()
      } else {

      }
    })
  }
  onActionClick() {
    this.messageService.add({ severity: 'info', summary: 'Action', detail: 'Button clicked' });
  }

  view() {
    this.messageService.add({ severity: 'info', summary: 'Voir', detail: 'Viewing item' });
  }

  validate() {
    this.messageService.add({ severity: 'success', summary: 'Valider', detail: 'Item validated' });
  }

  verify() {
    this.messageService.add({ severity: 'warn', summary: 'Vérifier', detail: 'Verification in progress' });
  }

  modify() {
    this.messageService.add({ severity: 'info', summary: 'Modifier', detail: 'Item modified' });
  }
  cloturerCaisse(event: any) {
    let one_pv = event.item.data
    console.log('Clôturer la caisse pour le procès-verbal:', one_pv);
    this.openModal_edit_caisse_pv_caisse_2(one_pv)
  }
  openModal_edit_caisse_pv_caisse_2(one_caisse_pv_caisse_2: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(ClotureComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.one_pv = one_caisse_pv_caisse_2;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_pv_caisse_2()
      } else {

      }
    })
  }

}
