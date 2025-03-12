import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import 'moment/locale/fr';
import Swal from 'sweetalert2';
import { IdbService } from '../idb/idb.service';

@Injectable({
  providedIn: 'root'
})
export class LaboratoireService {
  taf_base_url = "https://pharma.jant.tech/laboratoire/";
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

  mode: any = {
    status: true// true = online et false = offline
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

}
