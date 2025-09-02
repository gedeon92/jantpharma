import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root'
})
export class CronService {
  cron_taf_base_url = "https://cron.sentech.tech/"
  constructor(private http: HttpClient, private api: ApiService) { }
  
  async taf_post(path: string, data_to_send: any, on_success: Function, on_error: Function) {
    console.log("[CRON] Données envoyées au serveur:", {
      url: this.cron_taf_base_url + path,
      data: data_to_send
    });

    let segments = path.split("/")
    let dernier = segments[segments.length - 1]
    if (dernier.includes("get")) {// reception
      let reponse_offline = await this.api.get_from_local_storage(path)
      if (reponse_offline != null) {
        on_success(reponse_offline)
        console.log("On charge les données locales en attendant = ", reponse_offline)
      }
    }

    let api_url = this.cron_taf_base_url + path;
    const httpOptions = {
      headers: new HttpHeaders({
        Authorization: "Bearer " + await this.api.get_token(),
      })
    };
    this.http.post(api_url, data_to_send, httpOptions).subscribe(
      (reponse: any) => {// on success
        console.log("[CRON] Réponse du serveur:", reponse);
        on_success(reponse)
        this.api.save_on_local_storage(path, reponse)
      },
      (error: any) => {// on error
        this.api.on_taf_post_error(error, on_error)
      }
    )
  }
}
