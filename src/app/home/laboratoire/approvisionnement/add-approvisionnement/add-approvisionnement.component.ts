
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import * as XLSX from 'xlsx';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule,NgSelectModule,CommonModule],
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
  // les_factures: string[] = ['20-918269-00',
  //   '20-918270-00',
  //   '20-918814-00',
  //   '20-920321-00',
  //   '20-920322-00',
  //   '20-920323-00',
  //   '20-920324-00',
  //   '20-920325-00',
  //   '20-920326-00',
  //   '20-920477-00',
  //   '20-916146-00',
  //   '20-916542-00',
  //   '20-916594-00',
  //   '20-917894-00',
  //   '20-917895-00',
  //   '20-913787-00',
  //   '20-913947-00',
  //   '20-913948-00',
  //   '20-914499-00',
  //   '20-915145-00',
  //   '20-915284-00',
  //   '20-915855-00',
  //   '20-911970-00',
  //   '20-913232-00',
  //   '20-913233-00',
  //   '20-909396-00',
  //   '20-909397-00',
  //   '20-910598-00',
  //   '20-910599-00',
  //   '20-910600-00',
  //   '20-910849-00',
  //   '20-908382-00',
  //   '20-908383-00',
  //   '20-908557-00',
  //   '20-906959-00',
  //   '20-907928-00',
  //   '20-904185-00',
  //   '20-904754-00',
  //   '20-904755-00',
  //   '20-905851-00',
  //   '20-905852-00',
  //   '20-905853-00',
  //   '20-906153-00',
  //   '20-902565-00',
  //   '20-902566-00',
  //   '20-902655-00',
  //   '20-903957-00',
  //   '20-903958-00',
  //   '20-900469-00',
  //   '20-900470-00',
  //   '20-900471-00',
  //   '20-900472-00',
  //   '20-901628-00',
  //   '20-901629-00',
  //   '20-897458-00',
  //   '20-897459-00',
  //   '20-899066-00',
  //   '20-899419-00',
  //   '20-899420-00',
  //   '20-899421-00',
  //   '20-894768-00',
  //   '20-894769-00',
  //   '20-894770-00',
  //   '20-894771-00',
  //   '20-894772-00',
  //   '20-895476-00',
  //   '20-892580-00',
  //   '20-892581-00',
  //   '20-892582-00',
  //   '20-889852-00',
  //   '20-889853-00',
  //   '20-889854-00',
  //   '20-890080-00',
  //   '20-890081-00',
  //   '20-890910-00',
  //   '20-891372-00',
  //   '20-891467-00',
  //   '20-891468-00',
  //   '20-888566-00',
  //   '20-888567-00',
  //   '20-888708-00',
  //   '20-889124-00',
  //   '20-886537-00',
  //   '20-886538-00',
  //   '20-886539-00',
  //   '20-887330-00',
  //   '20-887331-00',
  //   '20-887886-00',
  //   '20-883568-00',
  //   '20-883569-00',
  //   '20-883982-00',
  //   '20-883983-00',
  //   '20-884497-00',
  //   '20-885685-00',
  //   '20-885686-00',
  //   '30-285224-00',
  //   '20-881669-00',
  //   '20-881670-00',
  //   '20-882562-00',
  //   '20-882563-00']
  les_factures: string[] = ['20-883130-00',
    '20-879441-00',
    '20-879974-00',
    '20-876824-00',
    '20-876825-00',
    '20-877750-00',
    '20-878420-00',
    '20-878421-00',
    '20-878422-00',
    '20-874326-00',
    '20-874327-00',
    '20-874340-00',
    '20-874444-00',
    '20-874445-00',
    '20-874492-00',
    '20-875525-00',
    '20-876057-00',
    '20-876058-00',
    '20-871817-00',
    '20-871818-00',
    '20-872126-00',
    '20-872518-00',
    '20-873160-00',
    '20-873397-00',
    '20-873398-00',
    '20-869729-00',
    '20-869730-00',
    '20-870970-00',
    '20-871582-00',
    '20-871583-00',
    '20-871584-00',
    '20-871585-00',
    '20-871691-00',
    '20-867712-00',
    '20-867713-00',
    '20-867040-00',
    '20-867041-00',
    '20-867042-00',
    '20-863000-00',
    '20-863001-00',
    '20-864023-00',
    '20-864024-00',
    '20-864025-00',
    '20-864770-00',
    '20-860676-00',
    '20-860677-00',
    '20-860902-00',
    '20-860903-00',
    '20-861489-00',
    '20-861490-00',
    '20-861491-00',
    '20-862368-00',
    '20-862369-00',
    '60-608191-00',
    '60-608164-00',
    '60-607964-00',
    '60-607445-00']
  index = 0
  loading_telechargement = false
  les_fichiers = [
    "2024-11-16_193012-invoices.xls",
    "2024-11-16_193015-invoices.xls",
    "2024-11-16_193018-invoices.xls",
    "2024-11-16_193021-invoices.xls",
    "2024-11-16_193024-invoices.xls",
    "2024-11-16_193027-invoices.xls",
    "2024-11-16_193030-invoices.xls",
    "2024-11-16_193033-invoices.xls",
    "2024-11-16_193036-invoices.xls",
    "2024-11-16_193039-invoices.xls",
    "2024-11-16_193042-invoices.xls",
    "2024-11-16_193045-invoices.xls",
    "2024-11-16_193048-invoices.xls",
    "2024-11-16_193051-invoices.xls",
    "2024-11-16_193054-invoices.xls",
    "2024-11-16_193057-invoices.xls",
    "2024-11-16_193100-invoices.xls",
    "2024-11-16_193103-invoices.xls",
    "2024-11-16_193106-invoices.xls",
    "2024-11-16_193109-invoices.xls",
    "2024-11-16_193112-invoices.xls",
    "2024-11-16_193115-invoices.xls",
    "2024-11-16_193118-invoices.xls",
    "2024-11-16_193121-invoices.xls",
    "2024-11-16_193124-invoices.xls",
    "2024-11-16_193127-invoices.xls",
    "2024-11-16_193130-invoices.xls",
    "2024-11-16_193133-invoices.xls",
    "2024-11-16_193136-invoices.xls",
    "2024-11-16_193139-invoices.xls",
    "2024-11-16_193142-invoices.xls",
    "2024-11-16_193145-invoices.xls",
    "2024-11-16_193148-invoices.xls",
    "2024-11-16_193151-invoices.xls",
    "2024-11-16_193154-invoices.xls",
    "2024-11-16_193157-invoices.xls",
    "2024-11-16_193200-invoices.xls",
    "2024-11-16_193203-invoices.xls",
    "2024-11-16_193206-invoices.xls",
    "2024-11-16_193209-invoices.xls",
    "2024-11-16_193212-invoices.xls",
    "2024-11-16_193215-invoices.xls",
    "2024-11-16_193218-invoices.xls",
    "2024-11-16_193221-invoices.xls",
    "2024-11-16_193224-invoices.xls",
    "2024-11-16_193227-invoices.xls",
    "2024-11-16_193230-invoices.xls",
    "2024-11-16_193233-invoices.xls",
    "2024-11-16_193236-invoices.xls",
    "2024-11-16_193239-invoices.xls",
    "2024-11-16_193242-invoices.xls",
    "2024-11-16_193245-invoices.xls",
    "2024-11-16_193248-invoices.xls",
    "2024-11-16_193251-invoices.xls",
    "2024-11-16_193254-invoices.xls",
    "2024-11-16_193257-invoices.xls",
    "2024-11-16_193300-invoices.xls",
    "2024-11-16_193303-invoices.xls",
    "2024-11-16_193306-invoices.xls",
    "2024-11-16_193309-invoices.xls",
    "2024-11-16_193312-invoices.xls",
    "2024-11-16_193315-invoices.xls",
    "2024-11-16_193318-invoices.xls",
    "2024-11-16_193321-invoices.xls",
    "2024-11-16_193324-invoices.xls",
    "2024-11-16_193327-invoices.xls",
    "2024-11-16_193330-invoices.xls",
    "2024-11-16_193333-invoices.xls",
    "2024-11-16_193336-invoices.xls",
    "2024-11-16_193339-invoices.xls",
    "2024-11-16_193342-invoices.xls",
    "2024-11-16_193345-invoices.xls",
    "2024-11-16_193348-invoices.xls",
    "2024-11-16_193351-invoices.xls",
    "2024-11-16_193354-invoices.xls",
    "2024-11-16_193357-invoices.xls",
    "2024-11-16_193400-invoices.xls",
    "2024-11-16_193403-invoices.xls",
    "2024-11-16_193406-invoices.xls",
    "2024-11-16_193409-invoices.xls",
    "2024-11-16_193412-invoices.xls",
    "2024-11-16_193415-invoices.xls",
    "2024-11-16_193418-invoices.xls",
    "2024-11-16_193421-invoices.xls",
    "2024-11-16_193424-invoices.xls",
    "2024-11-16_193427-invoices.xls",
    "2024-11-16_193430-invoices.xls",
    "2024-11-16_193433-invoices.xls",
    "2024-11-16_193436-invoices.xls",
    "2024-11-16_193439-invoices.xls",
    "2024-11-16_193442-invoices.xls",
    "2024-11-16_193445-invoices.xls",
    "2024-11-16_193448-invoices.xls",
    "2024-11-16_193451-invoices.xls",
    "2024-11-16_193454-invoices.xls",
    "2024-11-16_193457-invoices.xls",
    "2024-11-16_193500-invoices.xls",
    "2024-11-16_193503-invoices.xls",
    "2024-11-16_193506-invoices.xls",
    "2024-11-16_193509-invoices.xls",
    "2024-11-16_194003-invoices.xls",
    "2024-11-16_194005-invoices.xls",
    "2024-11-16_194008-invoices.xls",
    "2024-11-16_194011-invoices.xls",
    "2024-11-16_194014-invoices.xls",
    "2024-11-16_194017-invoices.xls",
    "2024-11-16_194020-invoices.xls",
    "2024-11-16_194023-invoices.xls",
    "2024-11-16_194026-invoices.xls",
    "2024-11-16_194029-invoices.xls",
    "2024-11-16_194032-invoices.xls",
    "2024-11-16_194036-invoices.xls",
    "2024-11-16_194039-invoices.xls",
    "2024-11-16_194041-invoices.xls",
    "2024-11-16_194044-invoices.xls",
    "2024-11-16_194047-invoices.xls",
    "2024-11-16_194051-invoices.xls",
    "2024-11-16_194053-invoices.xls",
    "2024-11-16_194056-invoices.xls",
    "2024-11-16_194059-invoices.xls",
    "2024-11-16_194102-invoices.xls",
    "2024-11-16_194105-invoices.xls",
    "2024-11-16_194108-invoices.xls",
    "2024-11-16_194112-invoices.xls",
    "2024-11-16_194114-invoices.xls",
    "2024-11-16_194118-invoices.xls",
    "2024-11-16_194121-invoices.xls",
    "2024-11-16_194123-invoices.xls",
    "2024-11-16_194127-invoices.xls",
    "2024-11-16_194129-invoices.xls",
    "2024-11-16_194133-invoices.xls",
    "2024-11-16_194136-invoices.xls",
    "2024-11-16_194139-invoices.xls",
    "2024-11-16_194141-invoices.xls",
    "2024-11-16_194144-invoices.xls",
    "2024-11-16_194148-invoices.xls",
    "2024-11-16_194151-invoices.xls",
    "2024-11-16_194154-invoices.xls",
    "2024-11-16_194156-invoices.xls",
    "2024-11-16_194200-invoices.xls",
    "2024-11-16_194202-invoices.xls",
    "2024-11-16_194206-invoices.xls",
    "2024-11-16_194209-invoices.xls",
    "2024-11-16_194212-invoices.xls",
    "2024-11-16_194215-invoices.xls",
    "2024-11-16_194218-invoices.xls",
    "2024-11-16_194221-invoices.xls",
    "2024-11-16_194224-invoices.xls",
    "2024-11-16_194227-invoices.xls",
    "2024-11-16_194230-invoices.xls",
    "2024-11-16_194233-invoices.xls",
    "2024-11-16_194236-invoices.xls",
    "2024-11-16_194239-invoices.xls",
    "2024-11-16_194242-invoices.xls",
    "2024-11-16_194245-invoices.xls",
    "2024-11-16_194248-invoices.xls",
    "2024-11-16_194251-invoices.xls"
  ]
  index_fichier = 0
  loading_upload = false
  constructor(public api1:ApiService,private formBuilder: FormBuilder, public api: LaboratoireService, public activeModal: NgbActiveModal, private http: HttpClient) { }


  ngOnInit(): void {
    this.userConneceted = this.api.token.user_connected;
    this.get_details_add_approvisionnement_form();
    this.init_form();
    this.get_approvisionnement();
  }

  init_form() {
    this.reactiveForm_add_approvisionnement = this.formBuilder.group({
      // id_type_approvisionnement: ["", Validators.required],
      bon_de_livraison: [this.generate_bon_livraison(), Validators.required],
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
    this.api.taf_post("approvisionnement/add", approvisionnement, (reponse: any) => {
      this.loading_add_approvisionnement = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
        this.onReset_add_approvisionnement()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.form_details.les_matiere_premieres = reponse.data.les_matiere_premieres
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
    this.api.taf_post("approvisionnement/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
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
    let laborex = this.form_details.les_fournisseurs.find((f: any) => f.nom.toLowerCase().includes("laborex"))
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
      let mp = this.form_details.les_matiere_premieres.find((o: any) => o.libelle === one_detail_commande['Description'])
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
  downloadAndParseExcel() {
    this.loading_telechargement = true
    let les_factures_test = this.les_factures//.slice(0, 3)
    let boucle = setInterval(() => {
      if (this.index < les_factures_test.length) {
        this.openInNewTab(les_factures_test[this.index]); // Ouvrir l'élément dans un nouvel onglet
        this.index++;
      } else {
        alert("Terminé");
        clearInterval(boucle); // Arrêter la boucle
        this.loading_telechargement = false
      }
    }, 3000);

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
  uploadAll() {
    this.loading_upload = true
    let les_fichiers_test = this.les_fichiers//.slice(0, 3)
    let boucle = setInterval(() => {
      if (this.index_fichier < les_fichiers_test.length) {
        this.loadExcelFile(les_fichiers_test[this.index_fichier]); // Ouvrir l'élément dans un nouvel onglet
        this.index_fichier++;
      } else {
        alert("Terminé");
        clearInterval(boucle); // Arrêter la boucle
        this.loading_upload = false
      }
    }, 3000);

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
    this.api.taf_post("approvisionnement/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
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

    generate_bon_livraison(){
      return moment().format("DD-MM-hh-mm")
    }
}
