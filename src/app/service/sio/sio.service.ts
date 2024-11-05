import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { map } from 'rxjs';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root'
})
export class SioService extends Socket {

  constructor(public socket: Socket, public api: ApiService) {
    super({ url: '', options: { reconnection: false } });
    // super({ url: 'https://notification.couvoiramar.tech/', options: { extraHeaders: { token: api.token.token_key } } });

  }
  update(data: any) {
    console.log("send: ", data)
    this.emit('update', data);
  }
  ecouteurs() {
    this.fromEvent('update').pipe(map((data: any) => console.log("update : ", data)));
    this.fromEvent('getUsers').pipe(map((data: any) => console.log("getUsers : ", data)));
  }
  getSocket(): any {
    return this
  }
  on_change(message_add: any, message_edit: any, callback: (data: any) => void) {
    this.on('connect', async (data: any) => {
      //console.log("connect = ", data);
      this.on('message', (data: any) => {
        if (data.type == message_add || data.type == message_edit) {
          //console.log("message = ", data);
          callback(data); // Exécuter la fonction de rappel fournie
        }
      });
    });
  }
  on_update(callback: (data: any) => void) {
    this.on('connect', async (data: any) => {
      //console.log("connect = ", data);
      this.on('update', (data: any) => {
        //console.log("update = ", data);
        callback(data); // Exécuter la fonction de rappel fournie
      });
    });
  }
  on_change_details(message: any, callback: () => void) {
    this.on('connect', async (data: any) => {
      //console.log("connect = ", data);
      this.on('message', (data: any) => {
        if (data.type == message) {
          //console.log("message = ", data);
          callback()
        }
      });
    });
  }
}
