import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { DetailClientComponent } from '../detail-client/detail-client.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { AddClientComponent } from '../add-client/add-client.component';
import { EditClientComponent } from '../edit-client/edit-client.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
    imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule,AddClientComponent,EditClientComponent,NgxPaginationModule],
  selector: 'app-list-client',
  templateUrl: './list-client.component.html',
  styleUrls: ['./list-client.component.scss']
})
export class ListClientComponent {
  @ViewChild('closseAddClientModal') closseAddClientModal!: ElementRef;
  @ViewChild('closseEditClientModal') closseEditClientModal!: ElementRef;

  loading_get_client = false
  les_clients: any[] = [];
  list: any[] = [];
  selected_client: any = undefined
  client_to_edit: any = undefined
  loading_delete_client = false

  filter: any = {
    text: "",
    type_entrepot: "",
    les_types_clients: []
  }
  p: number = 1;

  CT_MOI = false;
  loading_invite_user: boolean = false;

  constructor(public api: LaboratoireService, private modalService: NgbModal ,public router: Router) {}

  ngOnInit(): void {
    this.get_client()
  }
  get_client() {
    this.loading_get_client = true;
    this.api.taf_post("facturation_client/get", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_clients = reponse.data;
        this.filter_change();
        console.log("Opération effectuée avec succés sur la table client. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table client a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_client = false;
    }, (error: any) => {
      this.loading_get_client = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      // this.les_clients.unshift(event.client)
      // alert('dfg')
      this.CT_MOI = true;
      this.closseAddClientModal.nativeElement.click();
      this.get_client();
    } else {

    }
  }

  after_edit(params: any) {
    this.CT_MOI = true;
    this.closseEditClientModal.nativeElement.click();
    this.get_client();
    // this.les_clients[this.les_clients.indexOf(this.client_to_edit)] = params.new_data
  }
  voir_plus(one_client: any) {
    this.selected_client = one_client
  }
  on_click_edit(one_client: any) {
    this.client_to_edit = one_client
  }
  on_close_modal_edit() {
    this.client_to_edit = undefined
  }
  async delete_client(client: any) {
    if (await this.api.Swal_confirm("Êtes vous sûr de vouloir supprimer","cette action est irréversible")) {
      this.loading_delete_client = true;
      this.api.taf_post("facturation_client/delete", client, (reponse: any) => {
        //when success
        if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table client . Réponse = ", reponse)
          this.get_client()
          this.api.Swal_success("Opération effectuée avec succés")
        } else {
          console.log("L'opération sur la table client  a échoué. Réponse = ", reponse)
          this.api.Swal_error("L'opération a échouée")
        }
        this.loading_delete_client = false;
      },
        (error: any) => {
          //when error
          console.log("Erreur inconnue! ", error)
          this.loading_delete_client = false;
        })
    }
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_clients.filter((one_entrepot: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_entrepot).toLowerCase().includes(this.filter.text.toLowerCase())// text
      // let type_entrepot = this.filter.type_entrepot == "" || one_entrepot.libelle == this.filter.type_entrepot

      return text
    })
  }

  ivnvite_user(user:any){//invitation  de l'utiilisteur par mail
    console.log(user);

    this.loading_invite_user=true;
    this.api.taf_post(
      'client/invite',user,(reponse: any) => {
        if (reponse.status) {
          console.log(
            'Opération effectuée avec succès . Réponse= ',
            reponse
          );
          this.api.Swal_success('L\'invitation a été effectuée avec success');
        } else {
          console.log(
            "L'opération  a échoué. Réponse= ",
            reponse
          );
          this.api.Swal_error("L'invitation n'a pas été effectuéé");
        }
        this.loading_invite_user = false;
      },
      (error: any) => {
        this.loading_invite_user = false;
      }
    );
  }
  openModal_add_commande(selected_client:any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailClientComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.selected_client = selected_client;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
      } else {
      }
    })
  }
  clique_client(one_client: any) {
      this.router.navigate(["/home/facturation/client", one_client.id_client])
  }
}
