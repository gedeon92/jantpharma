import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddMatierePremiereComponent } from '../add-matiere-premiere/add-matiere-premiere.component';
import { EditMatierePremiereComponent } from '../edit-matiere-premiere/edit-matiere-premiere.component';
import { EditPrixComponent } from '../../prix/edit-prix/edit-prix.component';
import { AddPrixComponent } from '../../prix/add-prix/add-prix.component';
import * as XLSX from 'xlsx';
import moment from 'moment';
import { NgxPrintService, PrintOptions } from 'ngx-print';
@Component({
  selector: 'app-list-matiere-premiere',
  templateUrl: './list-matiere-premiere.component.html',
  styleUrls: ['./list-matiere-premiere.component.scss']
})
export class ListMatierePremiereComponent {
  @ViewChild('closseAddMatierePremiereModal') closseAddMatierePremiereModal!: ElementRef;
  @ViewChild('closseUpdateMatierePremiereModal') closseUpdateMatierePremiereModal!: ElementRef;

  loading_get_matiere_premiere = false
  les_matiere_premieres: any[] = []
  list: any[] = []
  selected_matiere_premiere: any = undefined
  matiere_premiere_to_edit: any = undefined
  loading_delete_matiere_premiere = false
  loading_archive_matiere_premiere=false
  is_articles_archive=true;

  // les_entrepots: any[]=[];
  filter: any = {
    text: "",
    id_entrepot: "",
    les_entrepots: [],
    id_type_matiere_premiere: "",
    les_type_matiere_premieres: [],
  }

  p: number = 1;
  p_matiere_premiere: number = 1;
  loading_export_data = false
  print_titre = ""

  // displayedItems: any[] = []; // Supprimé
  // searchQuery: string = ''; // Supprimé car inutilisé
  // currentIndex: number = 0; // Supprimé car inutilisé
  // pageSize: number = 100; // Supprimé car inutilisé
  // isSearching: boolean = false; // Supprimé car inutilisé

  constructor(public api: ApiService, private modalService: NgbModal, public printService: NgxPrintService) {

  }

  ngOnInit(): void {
    this.get_matiere_premiere();
    this.print_titre = 'JantPharma.Commercial.Produits' + moment().format("Do_MMMM_YYYY_h_mm_ss");
    // this.updateDisplayedItems(); // Supprimé car displayedItems n'est plus utilisé
  }

  get_matiere_premiere() {
    this.loading_get_matiere_premiere = true;
    this.api.taf_post("facturation_matiere_premiere/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_matiere_premieres = reponse.data.map((one: any) => {
          one.quantite_restante = +one.total_achat - +one.total_vente
          if (!one.quantite_restante || one.quantite_restante < one.seuil_de_stock) {
            one.stock_couleur = "bg-danger"
          } else if (one.quantite_restante < one.seuil_de_stock * 2) {
            one.stock_couleur = "bg-warning"
          } else if (one.quantite_restante > one.seuil_de_stock * 2) {
            one.stock_couleur = "bg-success"
          }
          return one
        })
        this.filter.les_type_matiere_premieres = this.les_matiere_premieres.reduce((res: any[], actu: any) => {
          let type_matiere_premiere_existe_index = res.findIndex((one: any) => one.id_type_matiere_premiere == actu.id_type_matiere_premiere)

          if (type_matiere_premiere_existe_index == -1) {

            res.push({
              id_type_matiere_premiere: actu.id_type_matiere_premiere,
              libelle_type_matiere_premiere: actu.libelle_type_matiere_premiere
            })
          } else {
          }
          return res
        }, [])
        console.log("filter = ", this.filter)
        // this.get_les_entrepot(this.les_matiere_premieres)
        this.filter_change(this.is_articles_archive)
        console.log("Opération effectuée avec succés sur la table matiere_premiere. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_matiere_premiere = false;
    }, (error: any) => {
      this.loading_get_matiere_premiere = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      // this.les_matiere_premieres.unshift(event.matiere_premiere);
      this.get_matiere_premiere();
      this.closseAddMatierePremiereModal.nativeElement.click();

    } else {

    }
  }

  after_edit(params: any) {
    // this.les_matiere_premieres[this.les_matiere_premieres.indexOf(this.matiere_premiere_to_edit)] = params.new_data;
    this.get_matiere_premiere();
    this.closseUpdateMatierePremiereModal.nativeElement.click();

  }

  voir_plus(one_matiere_premiere: any) {
    this.selected_matiere_premiere = one_matiere_premiere
  }

  on_click_edit(one_matiere_premiere: any) {
    this.matiere_premiere_to_edit = one_matiere_premiere
  }

  on_close_modal_edit() {
    this.matiere_premiere_to_edit = undefined
  }

  filter_change(type_artcile:any) {
    console.log("filter_change called with filter: ", this.filter);
    if (!this.les_matiere_premieres) {
      this.list = [];
      return;
    }
    this.list = this.les_matiere_premieres.filter((one_matiere_premiere: any) => {
      let text_match = this.filter.text == "" || JSON.stringify(one_matiere_premiere).toLowerCase().includes(this.filter.text.toLowerCase());
      let type_matiere_premiere_match = this.filter.id_type_matiere_premiere == "" || one_matiere_premiere.id_type_matiere_premiere == this.filter.id_type_matiere_premiere;
      // La variable type_artcile passée en argument n'est pas utilisée, this.is_articles_archive l'est.
      // Assumons que this.is_articles_archive est la source de vérité pour le statut.
      let type_articles_match = one_matiere_premiere.status == (this.is_articles_archive == true ? 1 : 0);

      return text_match && type_matiere_premiere_match && type_articles_match;
    });
    console.log("Filtered list length: ", this.list.length);
    // Si vous souhaitez réinitialiser la page à 1 lors d'un changement de filtre (si pagination réactivée plus tard)
    // this.p_matiere_premiere = 1;
  }
  get_les_entrepot(les_matiere_premieres: any[]) {
    this.filter.les_entrepots = les_matiere_premieres.reduce((res: any[], actu: any) => {
      let actu_exist = res.find((one: any) => one.id_entrepot == actu.id_entrepot)
      if (actu_exist) {// si actu existe deja dans res
        // rien
      } else {
        res.push(actu)
      }
      return res
    }, [])
  }
  openModal_add_article() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddMatierePremiereComponent, { ...options, backdrop: 'static', })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere()
      } else {

      }
    })
  }
  openModal_edit_article(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditMatierePremiereComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.matiere_premiere_to_edit = data
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere()
      } else {

      }
    })
  }
  openModal_edit_prix(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddPrixComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.matiere_premiere = data
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_matiere_premiere()
      } else {

      }
    })
  }

  async exporter_excel() {
    this.loading_export_data = true

    let data_to_export = this.list
      .map((one_matiere_premiere: any) => {
        return {
          // ID: "A°" + one_matiere_premiere.id_matiere_premiere,
          "Libellé": one_matiere_premiere.libelle,
          "Code CIP": one_matiere_premiere.code_cip,
          "Catégorie": one_matiere_premiere.libelle_type_matiere_premiere,
          // "Prix.Achat": (one_matiere_premiere.prix_achat || "") +
          //   (one_matiere_premiere.prix_achat_devise ? "( " + (one_matiere_premiere.prix_achat_devise) + " " + one_matiere_premiere.symbole + " )" : ""),
          "Prix de Vente": (one_matiere_premiere.prix || one_matiere_premiere.prix_defaut || "")
        }
      })
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data_to_export, {});
    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, worksheet, 'Feuille1');

    console.log("Exporting data", worksheet)
    /* save to file */
    let filename = "JantPharma.Commercial.Produits " + (moment().format("Do_MMMM_YYYY_h_mm_ss")) + '.xlsx'
    await XLSX.writeFile(wb, filename);
    this.loading_export_data = false
  }

  print() {
    this.api.hide_on_print = true
    console.log("hide_on_print = ", this.api.hide_on_print)
    setTimeout(() => {
      // window.print();
      const customPrintOptions: PrintOptions = new PrintOptions({
        printSectionId: 'print-section',
        useExistingCss: true,
        printTitle: 'JantPharma.Commercial.Produits' + moment().format("Do_MMMM_YYYY_h_mm_ss")
      });
      this.printService.print(customPrintOptions)
      this.api.hide_on_print = false
      console.log("hide_on_print = ", this.api.hide_on_print)
    }, 500);
  }


  async archiver_desarchiver_article(matiere_premiere:any,type:any){
    this.loading_archive_matiere_premiere = true;
    var attribut_status:number=0;
    if (type=='archiver') {
      attribut_status=0;
      if (!await this.api.Swal_confirm('Êtes vous sûr de vouloir archiver','Le produit ne pourra plus être commandé')) {
        return;
      }
    }else if (type=='desarchiver') {
      attribut_status=1;
    }
    this.api.taf_post("facturation_matiere_premiere/edit", {
      condition: { id_matiere_premiere: matiere_premiere.id_matiere_premiere },
      data: {status:attribut_status}
    }, (reponse: any) => {
      if (reponse.status) {
        // this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table matiere_premiere. Réponse= ", reponse);
        // this.onReset_edit_matiere_premiere()
        if (attribut_status==1) {
          this.api.Swal_success("Artcile désarchivé");
        }else{
          this.api.Swal_success("Artcile archivé");
        }
      } else {
        console.log("L'opération sur la table matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_archive_matiere_premiere = false;
    }, (error: any) => {
      this.loading_archive_matiere_premiere = false;
    })
    this.get_matiere_premiere();
  }

  switch_artciles_archive(){
    this.is_articles_archive=!this.is_articles_archive;
    this.filter_change(this.is_articles_archive);
    // this.filter_change(this.is_articles_archive);
  }

  // updateDisplayedItems() {
  //   const start = this.currentIndex * this.pageSize;
  //   const end = start + this.pageSize;
  //   this.displayedItems = this.les_matiere_premieres.slice(start, end);
  // }

  // onSearch(query: any) {
  //   this.searchQuery = query.toLowerCase();
  //   this.currentIndex = 0; // Réinitialise la recherche
  //   this.isSearching = true;
  //   this.paginateSearch();
  // }

  // paginateSearch() {
  //   if (this.searchQuery == '') {
  //     this.displayedItems = this.les_matiere_premieres.slice(0, 1000);
  //     this.filter_change(this.is_articles_archive);
  //   } else {
  //     const filteredItems = this.les_matiere_premieres.filter((item: any) => {
  //       return item.libelle.toLowerCase().includes(this.searchQuery);
  //     });

  //     if (filteredItems.length === 0) {
  //       this.displayedItems = [];
  //       this.isSearching = false;
  //     } else {
  //       const start = this.currentIndex * this.pageSize;
  //       const end = start + this.pageSize;
  //       this.displayedItems = filteredItems.slice(start, end);

  //       if (this.displayedItems.length === 0 && this.currentIndex < filteredItems.length / this.pageSize) {
  //         this.currentIndex++;
  //         this.paginateSearch();
  //       } else if (this.displayedItems.length === 0) {
  //         // Non trouvé après avoir parcouru tous les éléments
  //         this.isSearching = false;
  //       }
  //     }
  //   }
  // }

  // onClearSearch() {
  //   this.searchQuery = '';
  //   this.currentIndex = 0;
  //   this.isSearching = false;
  //   this.updateDisplayedItems();
  // }
}
