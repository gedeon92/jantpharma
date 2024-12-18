import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root'
})
export class SioService extends Socket {

  constructor(public api: ApiService) {
    let params = {
      hote: "pharma.jant.tech",
      roomid: api.current_entreprise.id_entreprise,
      token: api.token.token_key,
      data: JSON.stringify({ user: api.infos.utilisateur })
    }
    console.log("initialisation de sio, params = ", params)
    super({ url: 'https://sio.sentech.tech', options: { extraHeaders: params } });
    // super({ url: 'https://sio.jant.tech', options: { extraHeaders: params } });
  }
  update(data: any) {
    console.log("send: ", data)
    this.emit('update', data);
  }
  getSocket(): any {
    return this
  }
  on_change(message_add: any, message_edit: any, callback: (data: any) => void) {
    this.on('connect', async (data: any) => {
      // console.log("connect = ", data);
      this.on('message', (data: any) => {
        console.log("message = ", data);
        if (data.type == message_add || data.type == message_edit) {
          // console.log("message = ", data);
          callback(data); // Exécuter la fonction de rappel fournie
        }
      });
    });
  }
  on_update(callback: (data: any) => void) {
    this.on('connect', async (data: any) => {
      //console.log("connect = ", data);
      this.on('update', (data: any) => {
        console.log("update = ", data);
        callback(data); // Exécuter la fonction de rappel fournie
      });
    });
  }
  on_change_details(message: any, callback: () => void) {
    this.on('connect', async (data: any) => {
      console.log("connect = ", data);
      this.on('message', (data: any) => {
        if (data.type == message) {
          //console.log("message = ", data);
          callback()
        }
      });
    });
  }
}
