import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import moment from 'moment';
import 'moment/locale/fr';
import Swal from 'sweetalert2';
import { IdbService } from '../idb/idb.service';


@Injectable({
  providedIn: 'root'
})
export class ApiService {
  taf_base_url = "https://pharma.jant.tech/taf/";
  files_base_url = "https://pharma.jant.tech/logo/";
  network: any = {
    token: undefined,
    status: true,
    message: "Aucun probléme détecté",
  }
  token: any = {
    token_key: null,
    token_decoded: null,
    user_connected: null,
    is_expired: null,
    date_expiration: null
  }
  menu: any[] = []
  les_utilisateurs: any[] = []
  billetsData = [
    { value: 10000 },
    { value: 5000 },
    { value: 2000 },
    { value: 1000 },
    { value: 500 }
  ];
  piecesData = [
    { value: 500 },
    { value: 250 },
    { value: 200 },
    { value: 100 },
    { value: 50 },
    { value: 25 }
  ];
  mode: any = {
    status: true// true = online et false = offline
  }
  /*
  1 admin
  2 ...
  */
  full_menu: any[] = [
    {
      menu_header: "Commerciale",
      privileges: [2],//privilege du module
      items: [
        {
          text: "Dashboard",
          path: "/home/facturation/dashboard",
          icone: "bi bi-speedometer",
          privileges: [1, 5],
          items: []
        },
        {
          text: "Produits",
          path: "/home/facturation/produit",
          icone: "bi bi-box-seam",
          privileges: [1, 5, 6],
          items: []
        },
        {
          text: "Clients",
          path: "/home/facturation/client",
          icone: "bi bi-people",
          privileges: [1, 5, 6],
          items: []
        },
        // {
        //   text: "Comptes",
        //   path: "/home/facturation/compte",
        //   icone: "bi bi-person-circle",
        //   privileges: [1, 5, 6],
        //   items: []
        // },
        {
          text: "Achats",
          path: "/home/facturation/approvisionnement",
          icone: "bi bi-box-arrow-in-down",
          privileges: [1, 5, 6],
          items: []
        },
        {
          text: "Inventaire",
          path: "/home/facturation/controle",
          icone: "bi bi-lock",
          privileges: [1, 5, 6],
          items: []
        },
        // {
        //   text: "Transfert",
        //   path: "/home/facturation/transfert",
        //   icone: "bi bi-graph-up-arrow",
        //   privileges: [1, 5],
        //   items: []
        // },
        {
          text: "Stock",
          path: "/home/facturation/stock",
          icone: "bi bi-shop",
          privileges: [1, 5, 6],
          items: []
        },
        {
          text: "Vente",
          path: "/home/facturation/vente",
          icone: "bi bi-cart",
          privileges: [1, 5, 6, 7],
          items: []
        },
      ]
    },
    {
      menu_header: "Centre Hospitalier",
      privileges: [1],//privilege du module
      items: [
        {
          text: "Dashboard",
          path: "/home/centre/dashboard",
          icone: "bi bi-speedometer",
          privileges: [1, 5, 8, 9],
          items: []
        },
        {
          text: "Produits",
          path: "/home/centre/produit",
          icone: "bi bi-box-seam",
          privileges: [1, 5, 6, 8, 9],
          items: []
        },
        {
          text: "Patients",
          path: "/home/centre/client",
          icone: "bi bi-people",
          privileges: [1, 5, 6, 8, 9],
          items: []
        },
        // {
        //   text: "Comptes",
        //   path: "/home/centre/compte",
        //   icone: "bi bi-person-circle",
        //   privileges: [1, 5, 6],
        //   items: []
        // },
        {
          text: "Approvisionnement",
          path: "/home/centre/approvisionnement",
          icone: "bi bi-box-arrow-in-down",
          privileges: [1, 5, 6, 8],
          items: []
        },
        {
          text: "Inventaire",
          path: "/home/centre/controle",
          icone: "bi bi-lock",
          privileges: [1, 5, 8],
          items: []
        },
        // {
        //   text: "Transfert",
        //   path: "/home/centre/transfert",
        //   icone: "bi bi-graph-up-arrow",
        //   privileges: [1, 5],
        //   items: []
        // },
        {
          text: "Stock",
          path: "/home/centre/stock",
          icone: "bi bi-shop",
          privileges: [1, 5, 6, 8, 9],
          items: []
        },
        {
          text: "Vente",
          path: "/home/centre/vente",
          icone: "bi bi-cart",
          privileges: [1, 5, 6, 7, 8, 9],
          items: []
        },
        {
          text: "Comptabilité",
          path: "/home/caisse/ma_caisse",
          icone: "bi bi-cash-coin",
          privileges: [1, 2, 3, 4, 5, 8, 9],
          items: []
        },
      ]
    },
    {
      menu_header: "Laboratoire",
      privileges: [3],//privilege du module
      items: [
        {
          text: "Dashboard",
          path: "/home/laboratoire/dashboard",
          icone: "bi bi-speedometer",
          privileges: [1, 5],
          items: []
        },
        {
          text: "Produits",
          path: "/home/laboratoire/produit",
          icone: "bi bi-box-seam",
          privileges: [1, 5, 6],
          items: []
        },
        {
          text: "Clients",
          path: "/home/laboratoire/client",
          icone: "bi bi-people",
          privileges: [1, 5, 6],
          items: []
        },
        // {
        //   text: "Comptes",
        //   path: "/home/laboratoire/compte",
        //   icone: "bi bi-person-circle",
        //   privileges: [1, 5, 6],
        //   items: []
        // },
        {
          text: "Achats",
          path: "/home/laboratoire/approvisionnement",
          icone: "bi bi-box-arrow-in-down",
          privileges: [1, 5, 6],
          items: []
        },
        {
          text: "Inventaire",
          path: "/home/laboratoire/controle",
          icone: "bi bi-lock",
          privileges: [1, 5, 6],
          items: []
        },
        // {
        //   text: "Transfert",
        //   path: "/home/laboratoire/transfert",
        //   icone: "bi bi-graph-up-arrow",
        //   privileges: [1, 5],
        //   items: []
        // },
        {
          text: "Stock",
          path: "/home/laboratoire/stock",
          icone: "bi bi-shop",
          privileges: [1, 5, 6],
          items: []
        },
        {
          text: "Vente",
          path: "/home/laboratoire/vente",
          icone: "bi bi-cart",
          privileges: [1, 5, 6, 7],
          items: []
        },
      ]
    },
    // {
    //   menu_header: "Comptabilité",
    //   items: [
    //     // {
    //     //   text: "Tableau de bord",
    //     //   path: "/home/comptabilite/dashboard",
    //     //   icone: "bi bi-speedometer2",
    //     //   privileges: [],
    //     //   items: []
    //     // },
    //     {
    //       text: "Chèque",
    //       path: "/home/comptabilite/cheque",
    //       icone: "bi bi-wallet2",
    //       privileges: [1],
    //       items: []
    //     },
    //   ]
    // },
    {
      menu_header: "Caisse",
      privileges: [2],//privilege du module
      items: [
        // {
        //   text: "Tableau de bord",
        //   path: "/home/caisse/dashboard",
        //   icone: "bi bi-speedometer2",
        //   privileges: [],
        //   items: []
        // },
        {
          text: "Procès verbal",
          path: "/home/caisse/pv",
          icone: "bi bi-file-earmark-text",
          privileges: [1, 2, 3, 4, 5, 8, 9],
          items: []
        },
        // {
        //   text: "Procés verbal 2",
        //   path: "/home/caisse/ma_caisse",
        //   icone: "bi bi-file-earmark-text",
        //   privileges: [1, 5, 7],
        //   items: []
        // },
        {
          text: "Mode de paiement",
          path: "/home/caisse/mode_paiement",
          icone: "bi bi-graph-up-arrow",
          privileges: [1, 5, 8, 9],
          items: []
        },
        {
          text: "Caisse",
          path: "/home/caisse/caisse",
          icone: "bi bi-box",
          privileges: [1, 5, 8, 9],
          items: []
        },
        {
          text: "Session",
          path: "/home/caisse/session",
          icone: "bi bi-hourglass-split",
          privileges: [1, 5, 8, 9],
          items: []
        },
      ]
    },
    // {
    //   menu_header: "Pointage",
    //   privileges: [1, 2],//privilege du module
    //   items: [
    //     {
    //       text: "Tableau de bord",
    //       path: "/home/pointage/dashboard",
    //       icone: "bi bi-speedometer2",
    //       privileges: [1, 5, 8, 9],
    //       items: []
    //     },
    //     {
    //       text: "Pointage",
    //       path: "/home/pointage",
    //       icone: "bi bi-hand-thumbs-up",
    //       privileges: [1, 5, 8, 9],
    //       items: []
    //     },
    //     // {
    //     //   text: "Equipe",
    //     //   path: "/home/pointage/equipe",
    //     //   icone: "bi bi-person",
    //     //   privileges: [],
    //     //   items: []
    //     // },
    //   ]
    // },
    {
      menu_header: "Paramétrages",
      privileges: [1, 2,3],//privilege du module
      items: [
        {
          text: "Rappel",
          path: "/home/rappel",
          icone: "bi bi-bell",
          privileges: [],
          items: []
        },
        {
          text: "Entreprises",
          path: "/home/entreprise",
          icone: "bi bi-bank",
          privileges: [1],
          items: []
        },
        {
          text: "Utilisateurs",
          path: "/home/utilisateur",
          icone: "bi bi-person",
          privileges: [1, 5],
          items: []
        },
        {
          text: "Mon profil",
          path: "/home/profil",
          icone: "bi bi-person-circle",
          privileges: [],
          items: []
        },
        // {
        //   text: "Abonnement",
        //   path: "/home/abonnement",
        //   icone: "bi bi-heart",
        //   privileges: [],
        //   items: []
        // },
        // {
        //   text: "Service client JantPharma",
        //   path: "/home/service_client",
        //   icone: "bi bi-diagram-3",
        //   privileges: [],
        //   items: []
        // },
      ]
    },
    {
      menu_header: "Assistance",
      privileges: [1, 2,3],//privilege du module
      items: [
        {
          text: "Conversation",
          path: "/home/assistance/conversation",
          icone: "bi bi-chat",
          privileges: [],
          items: []
        },
        {
          text: "Documentation",
          path: "/home/assistance/documentation",
          icone: "bi bi-card-checklist",
          privileges: [],
          items: []
        },
        {
          text: "FAQ",
          path: "/home/assistance/faq",
          icone: "bi bi-question-square",
          privileges: [],
          items: []
        },
        {
          text: "Nous contacter",
          path: "/home/assistance/tickets",
          icone: "bi bi-telephone-forward",
          privileges: [],
          items: []
        },
      ]
    }
  ];


  les_droits: any = {
    // Gestion de la parti commerciale
    "produit.add": [1, 5, 6, 8],
    "produit.edit": [1, 5, 6, 8],
    "stock.add": [1, 5, 8],
    "stock.edit": [1, 5, 8],
    "vente.add": [1, 5, 6, 8, 9],
    "vente.edit": [1, 5, 6, 8, 9],
    "vente.chiffrage": [1, 5],
    "vente.acompte": [1, 7, 5, 6],


    // module cenre
    "dashboard.global": [1, 5],
    "approvisionnement.add": [1, 5],
    "approvisionnement.edit": [1, 5],
    "fournisseur.add": [1, 5],
    "fournisseur.edit": [1, 5],
    "entrepot.add": [1, 5],
    "entrepot.edit": [1, 5],
    "etat_commande.add": [1, 5],
    "etat_commande.edit": [1, 5],
    "voir.sessions": [1, 7, 5],

    // pv caisse module
    "caisse.verifier": [1, 5],
    "caisse.valider": [1, 5],

    // gestion des utilisateurs
    "utilisateur.edit": [1],
    "utilisateur.list": [1],

    // Module Assistance
    "Conversation":[1, 2, 3, 4, 5, 6, 7, 8,9],
    "FAQ":[1, 2, 3, 4, 5, 6, 7, 8,9],
    "Nous contacter":[1, 2, 3, 4, 5, 6, 7, 8,9],
    "Nous contacter.edit.priority":[1],
    "documentation.add":[1],

    // les routes
    "/home/profil": [1, 2, 3, 4, 5, 6, 7, 8],
    "/home/pointage": [1, 2, 3, 4, 5, 6, 7, 8],
    "/home/comptabilite/cheque": [1, 5, 8],
    "/home/caisse/pv": [1, 2, 3, 4, 5, 8],
    "/home/caisse/mode_paiement": [1, 5, 8],
    "/home/caisse/session": [1, 5, 8],
    "/home/caisse/caisse": [1, 5, 8],
    "/home/pointage/dashboard": [1, 5, 8],
    "/home/entreprise": [1],
    "/home/utilisateur": [1],
  }

  // les données
  /////// caisse
  les_pv_caisses: any[] = []
  /////// caisse
  les_cheques: any[] = []
  les_new_cheques: any[] = []
  settings: any = {
    cheque: {
      column: {
        all: ['id_cheque', 'date', 'code', 'nom', 'cheque', 'banque', 'echeance', 'montant', 'facture', 'date_encaissement', 'observation', 'commercial', 'produit', 'site', 'id_utilisateur', 'acompte', 'date_impaye', 'date_enregistrement'],
        selected: [
          {
            key: 'date',
            titre: "Date",
            terme_recherche: ''
          },
          {
            key: 'code',
            titre: "Code",
            terme_recherche: ''
          },
          {
            key: 'nom',
            titre: "Nom",
            terme_recherche: ''
          },
          {
            key: 'commercial',
            titre: "Com.",
            terme_recherche: ''
          },
          {
            key: 'cheque',
            titre: "Chèque",
            terme_recherche: ''
          },
          {
            key: 'banque',
            titre: "Banque",
            terme_recherche: ''
          },
          {
            key: 'echeance',
            titre: "D.échéance",
            terme_recherche: ''
          },
          {
            key: 'produit',
            titre: "Produit",
            terme_recherche: ''
          },
          {
            key: 'montant',
            titre: 'Montant',
            terme_recherche: ''
          },
          {
            key: 'facture',
            titre: "Facture",
            terme_recherche: ''
          },
          {
            key: 'date_encaissement',
            titre: "D.encaissement",
            terme_recherche: ''
          },
          {
            key: 'observation',
            titre: "Observation",
            terme_recherche: ''
          }
        ],
        add: [
          {
            key: 'date',
            titre: "Date",
            terme_recherche: ''
          },
          {
            key: 'code',
            titre: "Code",
            terme_recherche: ''
          },
          {
            key: 'nom',
            titre: "Nom",
            terme_recherche: ''
          },
          {
            key: 'commercial',
            titre: "Com.",
            terme_recherche: ''
          },
          {
            key: 'cheque',
            titre: "Chèque",
            terme_recherche: ''
          },
          {
            key: 'banque',
            titre: "Banque",
            terme_recherche: ''
          },
          {
            key: 'echeance',
            titre: "D.échéance",
            terme_recherche: ''
          },
          {
            key: 'produit',
            titre: "Produit",
            terme_recherche: ''
          },
          {
            key: 'montant',
            titre: 'Montant',
            terme_recherche: ''
          },
          {
            key: 'facture',
            titre: "Facture",
            terme_recherche: ''
          },
          {
            key: 'date_encaissement',
            titre: "D.encaissement",
            terme_recherche: ''
          },
          {
            key: 'observation',
            titre: "Observation",
            terme_recherche: ''
          }
        ],
      },
      items_par_page: 25,
      current_page: 1,
      max_size: 20
    }
  }

  infos: any = {
    utilisateur: {},
    les_entreprises: []
  }
  current_entreprise: any = {}
  loading_get_utilisateur = false
  les_commandes: any[] = []

  hide_on_print = false

  version: any = {
    id: "1.0.0"
  }
  constructor(private http: HttpClient, private route: Router, private idb: IdbService) { }
  // sauvegardes
  async get_from_local_storage(key: string): Promise<any> {
    try {
      let res: any = await this.idb.get_from_indexedDB(key)
      return res
    } catch (error) {
      console.error("erreur de recuperation", error)
      return null
    }
  }
  async save_on_local_storage(key: string, value: any): Promise<void> {
    await this.idb.save_on_indexedDB(key, value);
  }
  async delete_from_local_storage(key: string) {
    await this.idb.delete_from_indexedDB(key);
  }

  async get_token() {
    //le token n'est pas encore chargé
    if (this.network.token == undefined) {
      this.network.token = await this.get_from_local_storage("token")
      if (this.network.token != undefined && this.network.token != null) {// token existant
        this.update_data_from_token()// mise a jour du token
      }
    } else {// token dèja chargé
      this.update_data_from_token()// mise a jour du token
    }
    return this.network.token
  }
  //les requetes http
  async taf_get(path: string, on_success: Function, on_error: Function) {
    let api_url = this.taf_base_url + path;
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: "Bearer " + await this.get_token(),
      })
    };

    this.http.get(api_url, httpOptions).subscribe(
      (reponse: any) => {// on success
        on_success(reponse)
      },
      (error: any) => {// on error
        this.on_taf_get_error(error, on_error)
      }
    )
  }
  on_taf_get_error(error: any, on_error: Function) {
    this.network.status = false;
    this.network.message = error
    alert("Merci de vérifier votre connexion")
    on_error(error)
  }
  async taf_post(path: string, data_to_send: any, on_success: Function, on_error: Function) {
    let segments = path.split("/")
    let dernier = segments[segments.length - 1]
    // if (dernier.includes("get")) {// reception
    //   // let reponse_offline = await this.get_from_local_storage(path)
    //   let reponse_offline = await this.idb.get_from_indexedDB(path)
    //   if (reponse_offline != null) {
    //     on_success(reponse_offline)
    //     console.log("On charge les données locales en attendant = ", reponse_offline)
    //   }
    // }

    let api_url = this.taf_base_url + path;
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: "Bearer " + await this.get_token(),
      })
    };
    this.http.post(api_url, data_to_send, httpOptions).subscribe(
      (reponse: any) => {// on success
        on_success(reponse)
        // this.save_on_local_storage(path, reponse)
        this.idb.save_on_indexedDB(path, reponse);
      },
      (error: any) => {// on error
        this.on_taf_post_error(error, on_error)
      }
    )
  }
  async taf_post_with_files(path: string, data_to_send: any, form_files: any, on_success: Function, on_error: Function) {
    let api_url = this.taf_base_url + path;
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: "Bearer " + await this.get_token(),
      })
    };
    const formData = new FormData();
    // Ajouter les données du formulaire au FormData
    for (const key in data_to_send) {
      formData.append(key, data_to_send[key]);
    }
    // Ajouter les fichiers sélectionné au FormData
    for (const key in form_files) {
      for (let i = 0; i < form_files[key].length; i++) {
        const one_file = form_files[key][i];
        formData.append(key + "[]", one_file);
      }
    }
    this.http.post(api_url, formData, httpOptions).subscribe(
      (reponse: any) => {// on success
        on_success(reponse)
      },
      (error: any) => {// on error
        this.on_taf_post_error(error, on_error)
      }
    )
  }
  async taf_post_login(path: string, data_to_send: any, on_success: Function, on_error: Function) {
    let api_url = this.taf_base_url + path;

    this.http.post(api_url, data_to_send).subscribe(
      (reponse: any) => {// on success
        on_success(reponse)
      },
      (error: any) => {// on error
        this.on_taf_post_error(error, on_error)
      }
    )
  }
  on_taf_post_error(error: any, on_error: any) {
    this.network.status = false;
    this.network.message = error
    alert("Merci de vérifier votre connexion")
    on_error(error)
  }
  async update_data_from_token() {
    let token_key = await this.get_from_local_storage("token")
    const helper = new JwtHelperService();
    const decodedToken = helper.decodeToken(token_key);
    const expirationDate = helper.getTokenExpirationDate(token_key);
    const isExpired = helper.isTokenExpired(token_key);

    this.token = {
      token_key: token_key,
      token_decoded: decodedToken,
      user_connected: decodedToken.taf_data,
      is_expired: isExpired,
      date_expiration: expirationDate
    }
    if (this.token.is_expired) {
      this.on_token_expire()
    }
  }
  decode_token(token_text: string) {
    const helper = new JwtHelperService();
    const decodedToken = helper.decodeToken(token_text);
    const expirationDate = helper.getTokenExpirationDate(token_text);
    const isExpired = helper.isTokenExpired(token_text);

    return {
      token_key: token_text,
      token_decoded: decodedToken,
      user_connected: decodedToken.taf_data,
      is_expired: isExpired,
      date_expiration: expirationDate
    }
  }
  on_token_expire() {
    alert("Votre session s'est expiré! Veuillez vous connecter à nouveau")
    this.delete_from_local_storage("token")
    this.route.navigate(['/public/login'])
  }

  Swal_success(title: any) {
    let succes = Swal.fire({
      title: title,
      icon: "success",
      timer: 500
    });
    return succes
  }

  Swal_error(title: any) {
    let error = Swal.fire({
      title: title,
      icon: "error",
      timer: 800
    });
    return error
  }

  Swal_info(title: any) {
    let info = Swal.fire({
      title: title,
      icon: "info",
      timer: 1500
    });
    return info
  }

  async Swal_confirm(titre: any, text: any) {
    const result = await Swal.fire({
      title: titre,
      text: text,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Oui",
      cancelButtonText: "Non"
    });
    return result.isConfirmed;
  }

  deconnexion() {
    this.delete_from_local_storage("token")

    this.network = {
      token: undefined,
      status: true,
      message: "Aucun probléme détecté",
    }
    this.token = {
      token_key: null,
      token_decoded: null,
      user_connected: null,
      is_expired: null,
      date_expiration: null
    }
    this.route.navigate(['/'])
  }

  custom_menu() {
    console.log("agent", this.token.token_decoded.taf_data)
    let id_type_utilisateur = this.current_entreprise.id_utilisateur || 0
    let id_privilege = this.current_entreprise.id_privilege || 0
    let id_type_entreprise = this.current_entreprise.id_type_entreprise || 0
    console.log("id_type_entreprise", id_privilege)
    this.menu = this.full_menu.map((one: any) => {
      let res = Object.assign({}, one)
      res.items = one.items.filter((one_item: any) => {
        let is_vide = one_item.privileges.length == 0
        let es_dans_privileges = one_item.privileges.indexOf(id_privilege) != -1
        let es_dans_type_entreprise = one.privileges.indexOf(id_type_entreprise) != -1
        return is_vide || (es_dans_privileges && es_dans_type_entreprise)
      }).map((one_item: any) => {
        let res2 = Object.assign({}, one_item)
        res2.items = one_item.items.filter((one_sub_item: any) => {
          let is_vide = one_sub_item.privileges.length == 0
          let es_dans_privileges = one_sub_item.privileges.indexOf(id_privilege) != -1
          return is_vide || es_dans_privileges
        })
        return res2
      })
      return res
    }).filter((one: any) => one.items.length > 0)
    // console.log("full_menu= ", this.full_menu, " menu= ", this.menu)
  }
  can(action: string): boolean {
    let id_type_utilisateur = +this.current_entreprise.id_privilege || 0
    if (this.les_droits[action] && this.les_droits[action].indexOf(id_type_utilisateur) != -1) {
      return true
    } else {
      return false
    }
  }
  formatNumber(value: string): string {
    if (!value || isNaN(Number(value))) {
      return value; // Retourne la valeur telle quelle si elle est null, vide ou non numérique
    }
    return Number(value).toLocaleString('fr-FR'); // Utilise Number.toLocaleString pour formater le nombre
  }

  // mode online/offline
  mode_online_offline() {
    // console.warn('before',this.mode.status)
    this.mode.status = !this.mode.status;
    // console.warn('after',this.mode.status)
    return this.mode.status;
  }
  transformer_commande(data: any[]): any[] {
    console.log("datat", data)
    return data.reduce((res: any[], actu: any) => {
      // verifier si
      const newEntry = Object.assign({}, actu)
      let actu_existe_index = res.findIndex((one: any) => one.id_commande == actu.id_commande)// -1 s'il n'existe pas
      if (actu_existe_index !== -1) {
        res[actu_existe_index].les_details.push(newEntry);
      } else {
        newEntry.les_details = [actu]
        res.push(newEntry);
      }
      return res
    }, [])
      .map((one: any) => {
        one.montant_total = 0;
        let data_grouped_by_details_commande = one.les_details = one.les_details.reduce((res: any[], actu: any) => {
          // verifier si
          const newEntry = Object.assign({}, actu)
          let actu_existe_index = res.findIndex((one2: any) => one2.id_detail_commande == actu.id_detail_commande)// -1 s'il n'existe pas
          one.montant_total += (+actu.quantite * +actu.prix_ui) || 0;
          if (actu_existe_index !== -1) {
            // newEntry.quantite_livree+
            res[actu_existe_index].quantite_livree+=newEntry.quantite_livree;
            res[actu_existe_index].les_details.push({
              id_accompte: one.id_accompte,
              v_accompte: actu.v_accompte,
              date_accompte: actu.date_accompte,
              heure_acompte: actu.heure_acompte,
              mode_de_paiement: actu.mode_de_paiement,
              id_mode_de_paiement: actu.id_mode_de_paiement_acompte,
              id_compte: actu.id_compte_accompte
            });
          } else {
            newEntry.les_details = [{
              id_accompte: one.id_accompte,
              v_accompte: actu.v_accompte,
              date_accompte: actu.date_accompte,
              heure_acompte: actu.heure_acompte,
              mode_de_paiement: actu.mode_de_paiement,
              id_mode_de_paiement: actu.id_mode_de_paiement_acompte,
              id_compte: actu.id_compte_accompte
            }]
            res.push(newEntry);
          }
          return res
        }, [])
        one.montant_a_payer = data_grouped_by_details_commande.reduce((prev: number, actu: any) => {
          return prev + +((actu.tva) ? ((actu.prix_ui * actu.quantite) + (actu.prix_ui * actu.quantite * 0.18)) : (actu.prix_ui * actu.quantite))
        }, 0)
        one.total_accompte = one.les_details[0].les_details.reduce((prev: number, actu: any) => {
          // console.warn("gg", one)
          return prev + +actu.v_accompte
        }, 0)

        if (one.reduction) {
          one.montant_a_payer = +one.montant_a_payer - (+one.montant_a_payer * (one.taux_de_reduction / 100));
        }
        one.reste_a_payer = +one.montant_a_payer - +one.total_accompte

        // console.log("testest", one)
        // etat des commandes
        if (one.id_etat_commande == 1) {
          one.etat_commande_couleur = "text-secondary"
        } else if (one.id_etat_commande == 2) {
          one.etat_commande_couleur = "text-success"
        } else if (one.id_etat_commande == 3) {
          one.etat_commande_couleur = "text-danger"
        } else if (one.id_etat_commande == 4) {
          one.etat_commande_couleur = "text-warning"
        } else if (one.id_etat_commande == 5) {
          one.etat_commande_couleur = "text-info"
        }
        one.reste_a_livre = one.les_details.reduce((prev: number, actu: any) => {
          return +prev + +actu.reste_a_livrer;
        }, 0)
        // etat de paiement
        if (+one.reste_a_payer == +one.montant_a_payer) {
          one.etat_paiement_couleur = "text-danger"
        } else if (+one.reste_a_payer == 0) {
          one.etat_paiement_couleur = "text-success"
        } else if (+one.reste_a_payer < +one.montant_a_payer) {
          one.etat_paiement_couleur = "text-warning"
        } else {
          one.etat_paiement_couleur = "text-secondary"
        }
        // dette accompte par date
        one.les_details = one.les_details.map((a: any) => {
          a.les_details = a.les_details
            // .sort((a: any, b: any) => b.id_accompte - a.id_accompte<0)
            .reduce((res: any[], actu: any, index: number) => {
              let precedent = res[index - 1]
              actu.cumul_acompte = +(precedent?.cumul_acompte || 0) + +actu.v_accompte
              actu.dette_apres_acompte = +one.montant_ttc ?
                +one.montant_ttc - +actu.cumul_acompte :
                +one.montant_a_payer - +actu.cumul_acompte
              actu.dette_avant_acompte = +actu.dette_apres_acompte + +actu.v_accompte

              res.push(actu)
              return res
            }, [])
          return a
        })
        return one
      })
  }
  transformer_article(data: any[]): any[] {
    return data.map((one: any) => {
      one.quantite_theorique = +one.dernier_inventaire + +one.total_achat - +one.total_vente
      one.ecart = +one.quantite_reelle - +one.quantite_theorique
      one.perte_profit = one.ecart * (one.prix || one.prix_defaut)
      one.perte_profit_achat = one.ecart * (one.prix_achat)
      one.perte_profit_achat_devise = one.ecart * one.prix_achat_devise
      // ecart
      if (one.ecart < 0) {
        one.ecart_couleur = "bg-danger"
      } else if (one.ecart == 0) {
        one.ecart_couleur = "bg-success"
      } else if (one.ecart > 0) {
        one.ecart_couleur = "bg-secondary"
      }
      return one
    })
  }

  is_already_selected(id: any, form: any, condition: string) {//la fonction désactive les options déja sélectionné dans le select
    return form.filter((one_detail: any) => one_detail[condition] == id)[0]?.[condition] || 0
  }

  format_date(date_string: string) {
    return {
      full: moment(date_string).locale("fr").format("dddd Do MMMM YYYY"),// 27 février 2023
      jma: moment(date_string).locale("fr").format("Do MMMM YYYY"),// jeudi ...
      jma2: moment(date_string).locale("fr").format("DD-MM-YYYY"),// 01-11-2023
      jma3: moment(date_string).locale("fr").format("YYYY-MM-DD"),// 2023-10-21
      jma3_hour: moment(date_string).locale("fr").format("YYYY-MM-DD HH:mm"),// 2023-10-21 14:50
      full_datetime: moment(date_string).locale("fr").format("dddd Do MMMM YYYY à HH:mm"),// 27 février 2023
    }
  }
  format_current_date() {
    return {
      full: moment().locale("fr").format("dddd Do MMMM YYYY"),// 27 février 2023
      jma: moment().locale("fr").format("Do MMMM YYYY"),// jeudi ...
      jma2: moment().locale("fr").format("DD-MM-YYYY"),// 01-11-2023
      jma3: moment().locale("fr").format("YYYY-MM-DD"),// 2023-10-21
      jma3_hour: moment().locale("fr").format("YYYY-MM-DD HH:mm"),// 2023-10-21 14:50
      full_datetime: moment().locale("fr").format("dddd Do MMMM YYYY à HH:mm"),// 27 février 2023
    }
  }
  // toast(message: string, summary: string = 'Alert', severity: string = 'secondary') {
  //   this.messageService.add({ detail: message, severity: severity, summary: summary });
  // }

  // pour les graph
  genererMoisEntreDeuxDates(dateDebut: string, dateFin: string): string[] {
    const debut = new Date(dateDebut); // Convertir la date de début
    const fin = new Date(dateFin); // Convertir la date de fin
    const moisEntreDates: string[] = []; // Tableau pour stocker les mois

    const moisFormat = (date: Date) => {
      const mois = date.toLocaleString('fr', { month: 'short' }); // Format court du mois en français
      const annee = date.getFullYear(); // Récupérer l'année
      return `${mois}-${annee}`; // Retourner 'jan-2024', 'fev-2024', etc.
    };

    // Boucle pour parcourir les mois entre les deux dates
    const currentDate = new Date(debut);
    while (currentDate <= fin) {
      moisEntreDates.push(moisFormat(currentDate)); // Ajouter le mois formaté au tableau
      currentDate.setMonth(currentDate.getMonth() + 1); // Passer au mois suivant
    }

    return moisEntreDates;
  }
}
