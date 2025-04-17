
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import * as XLSX from 'xlsx';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
@Component({
  selector: 'app-add-approvisionnement',
  templateUrl: './add-approvisionnement.component.html',
  styleUrls: ['./add-approvisionnement.component.css']
})
export class AddApprovisionnementComponent {
  reactiveForm_add_approvisionnement !: FormGroup;
  submitted: boolean = false
  loading_add_approvisionnement: boolean = false
  form_details: any = {};
  list: any[] = [];
  loading_get_details_add_approvisionnement_form = false
  userConneceted: any;
  show_matiere_premiere: boolean = true;
  stats: any = {
    montant_total: 0,
    devise: {
      titre: "FCFA",
      symbole: "f"
    }
  }

  csvData: any = [];
  excelData: any = [];

  loading_get_approvisionnement=false;
  les_approvisionnements:any=[];
  loading_upload_approvisionnement=false;
  index = 0
  loading_telechargement = false

  index_fichier = 0
  loading_upload = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal, private http: HttpClient) { }


  ngOnInit(): void {
    this.userConneceted = this.api.token.user_connected;
    this.get_details_add_approvisionnement_form();
    this.init_form();
    this.get_approvisionnement();
  }

  init_form() {
    this.reactiveForm_add_approvisionnement = this.formBuilder.group({
      // id_type_approvisionnement: ["", Validators.required],
      bon_de_livraison: ["", Validators.required],
      date_arrivee: [moment().format("YYYY-MM-DD"), Validators.required],
      id_fournisseur: ["", Validators.required],
      id_etat_approvisionnement: ["1", Validators.required],
      les_details: this.formBuilder.array([this.createForm()])
    });
    this.reactiveForm_add_approvisionnement.valueChanges.subscribe((data: any) => {
      console.log("data = ", data)
      this.stats.montant_total = data.les_details.reduce((res: number, actu: any) => {
        res += actu.prix_unitaire * actu.quantite
        return res
      }, 0)
      this.stats.montant_total_devise = data.les_details.reduce((res: number, actu: any) => {
        res += actu.prix_unitaire_devise * actu.quantite
        return res
      }, 0)
    })
  }
  // Fonction pour créer un nouveau formulaire de matière premiere
  createForm(one?: any): FormGroup {
    return this.formBuilder.group({
      id_matiere_premiere: [one?.id_matiere_premiere || "", Validators.required],
      quantite: [one?.quantite || "", Validators.required],
      prix_unitaire: [one?.prix_unitaire || ""],
      date_peremption: [one?.date_peremption || ""],//, Validators.required],
      mp: this.formBuilder.group({
        id_type_matiere_premiere: one?.mp?.id_type_matiere_premiere,
        libelle: one?.mp?.libelle,
        prix_defaut: one?.mp?.prix_defaut,
        prix_achat: one?.mp?.prix_achat,
        unite_de_mesure: one?.mp?.unite_de_mesure,
        code_cip: one?.mp?.code_cip,
        marque: one?.mp?.marque,
        id_entreprise: this.api.current_entreprise.id_entreprise,
        id_utilisateur: this.api.current_entreprise.id_utilisateur,
      })
    });
  }

  // Ajouter un nouveau formulaire de matière première au tableau
  onAddForm() {
    (this.f.les_details as FormArray).push(this.createForm());
  }

  // Supprimer un formulaire de matière première du tableau
  onRemoveForm(index: number) {
    if (this.f.les_details.length > 1) {
      (this.f.les_details as FormArray).removeAt(index);
    } else {
      this.api.Swal_error('Il faut avoir au moins un produit pour effectuer un approvisionnement.')
    }
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_approvisionnement.controls; }

  type_is_selected(mp: any) {
    this.list = this.list.filter((elt: any) => elt !== mp);
    console.log(this.list);
  }

  // validation du formulaire
  onSubmit_add_approvisionnement() {
    this.submitted = true;
    if (this.reactiveForm_add_approvisionnement.invalid) {
      this.api.Swal_error("Formulaire incomplet")
      return;
    }
    var approvisionnement = this.reactiveForm_add_approvisionnement.value;
    approvisionnement.montant_total = this.stats.montant_total
    approvisionnement.id_entreprise = this.api.current_entreprise.id_entreprise
    console.log("approvisionnement", approvisionnement)
    this.add_approvisionnement(approvisionnement);
  }

  // vider le formulaire
  onReset_add_approvisionnement() {
    this.submitted = false;
    this.init_form()
  }

  add_approvisionnement(approvisionnement: any) {
    this.loading_add_approvisionnement = true;
    console.log(approvisionnement.id_type_approvisionnement)
    this.api.taf_post("facturation_approvisionnement/add", approvisionnement, (reponse: any) => {
      this.loading_add_approvisionnement = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
        this.onReset_add_approvisionnement()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.form_details.les_facturation_matiere_premieres = reponse.data.les_facturation_matiere_premieres
        this.activeModal.close({ status: true })
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_approvisionnement = false;
    })
  }

  get_details_add_approvisionnement_form() {
    this.loading_get_details_add_approvisionnement_form = true;
    this.api.taf_post("facturation_approvisionnement/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_approvisionnement_form = false;
    }, (error: any) => {
      this.loading_get_details_add_approvisionnement_form = false;
    })
  }
  onFileChange(event: any) {
    const file = event.target.files[0];
    const fileExtension = file.name.split('.').pop();

    if (fileExtension === 'csv') {
      // this.parseCSV(file);
      alert('Essayez avec un fichier excel');
    } else if (fileExtension === 'xls' || fileExtension === 'xlsx') {
      this.parseExcel(file);
      // alert('Excel.');
    } else {
      alert('Veuillez importer un fichier Excel.');
    }
  }


  parseExcel(file: File) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      console.log("workbook ", workbook)
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Convertir en format clé-valeur, en utilisant la première ligne comme entêtes
      this.excelData = XLSX.utils.sheet_to_json(worksheet, {});
      console.log('file = ', file);
      // bon_de_livraison
      if (this.les_approvisionnements.find((one:any)=>this.excelData[0]["Numero Facture"]==one.bon_de_livraison)) {
        this.api.Swal_info('Cet approvisionnement existe déjà');
      }else{
        this.update_form_from_xls_file(file.name)
      }
    };
    reader.readAsArrayBuffer(file);
  }
  update_form_from_xls_file(file_name: string) {
    // Fournisseur
    let laborex = this.form_details.les_facturation_fournisseurs.find((f: any) => f.nom.toLowerCase().includes("laborex"))
    console.log("laborex = ", laborex)
    if (file_name.includes("invoices") && laborex) {
      this.reactiveForm_add_approvisionnement.patchValue({
        id_fournisseur: laborex?.id_fournisseur
      })
    }
    // N° facture et date de commande
    this.reactiveForm_add_approvisionnement.patchValue({
      date_arrivee: moment(this.excelData[0]["Date"], "DD/MM/YYYY").format("YYYY-MM-DD"),
      bon_de_livraison: this.excelData[0]["Numero Facture"]
    })
    // remplir les detais commande
    this.f.les_details = (this.formBuilder.array(this.excelData.map((one_detail_commande: any) => {
      let mp = this.form_details.les_facturation_matiere_premieres.find((o: any) => o.libelle === one_detail_commande['Description'])
      if (mp) {// le produit existe deja
        return this.createForm({
          id_matiere_premiere: mp?.id_matiere_premiere || "0",
          id_entrepot: mp?.id_entrepot || "",
          quantite: one_detail_commande['Quantitee livree'] || "1",
          prix_unitaire: parseFloat(one_detail_commande['Prix TTC']).toFixed(2) || "",
        })
      } else {// le produit n'existe pas encore et il faut le créer
        return this.createForm({
          id_matiere_premiere: "0",
          id_entrepot: mp?.id_entrepot || "",
          quantite: one_detail_commande['Quantitee livree'] || "1",
          prix_unitaire: parseFloat(one_detail_commande['Prix TTC']).toFixed(2) || "",
          mp: {
            id_type_matiere_premiere: "",
            libelle: one_detail_commande["Description"],
            prix_defaut: one_detail_commande["Prix public"],
            prix_achat: one_detail_commande["Prix TTC"],
            unite_de_mesure: "Unité",
            id_entrepot: "",
            code_cip: one_detail_commande["Code Cip"],
            marque: ""
          }
        })
      }
    })) as FormArray);
    this.reactiveForm_add_approvisionnement.updateValueAndValidity()
  }
  openInNewTab(facture: string) {
    let id = this.get_id_from_facture(facture)
    const url = "https://www.laborex-senegal.com/fr/getcsv/" + id + "/01/0/xls"
    console.log("url = ", url);

    window.open(url, '_blank'); // '_blank' ouvre dans un nouvel onglet
  }
  get_id_from_facture(invoiceNumber: string): string {
    // Utilisation d'une expression régulière pour capturer les 6 chiffres du milieu
    const match = invoiceNumber.match(/^\d{2}-(\d{6})-\d{2}$/);
    return match ? match[1] : ''; // Retourne les chiffres ou une chaîne vide si non valide
  }
  loadExcelFile(file_name: string): void {
    // let file_name = "2024-11-16_193327-invoices.xls"
    const filePath = 'assets/laborex_factures_pharmacie_dior/' + file_name; // Chemin vers le fichier XLSX
    // const filePath = 'assets/docs/2024-11-16_193257-invoices.xls'; // Chemin vers le fichier XLSX

    this.http.get(filePath, { responseType: 'arraybuffer' }).subscribe(
      (data) => {
        const workbook: XLSX.WorkBook = XLSX.read(new Uint8Array(data), { type: 'array' });

        // Récupérer la première feuille
        const sheetName: string = workbook.SheetNames[0];
        const sheet: XLSX.WorkSheet = workbook.Sheets[sheetName];

        // Convertir la feuille en JSON
        this.excelData = XLSX.utils.sheet_to_json(sheet, {});
        console.log(this.excelData); // Affiche les données dans la console
        this.update_form_from_xls_file(file_name)
        setTimeout(() => {
          this.onSubmit_add_approvisionnement()
        }, 500);
      },
      (error) => {
        console.error('Erreur lors du chargement du fichier Excel:', error);
      }
    );
  }

  get_approvisionnement() {
    this.loading_get_approvisionnement = true;
    this.api.taf_post("facturation_approvisionnement/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_approvisionnements = reponse.data;
        console.log("L'opération sur la table approvisionnement . Réponse= ", this.les_approvisionnements);
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_approvisionnement = false;
    }, (error: any) => {
      this.loading_get_approvisionnement = false;
    })
  }
}
