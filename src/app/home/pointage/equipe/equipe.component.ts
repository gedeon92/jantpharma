import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../service/api/api.service';
import moment from 'moment';

@Component({
  selector: 'app-equipe',
  templateUrl: './equipe.component.html',
  styleUrl: './equipe.component.scss'
})
export class EquipeComponent implements OnInit, OnChanges {
  loading_get_pointage = false
  @Input()
  les_pointages: any[] = []
  les_utilisateurs: any[] = []
  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log("change = ", changes)
    this.les_utilisateurs = this.les_pointages.reduce((res: any[], actu: any) => {
      let utilisateur_existe_index = res.findIndex((one: any) => one.id_utilisateur == actu.id_utilisateur)
      if (utilisateur_existe_index != -1) {
        res[utilisateur_existe_index].les_pointages.push(actu)
      } else {
        actu.les_pointages = [Object.assign({}, actu)]
        res.push(actu)
      }
      return res
    }, [])
      .map((one_utilisateur: any) => {
        one_utilisateur.jour = 20
        one_utilisateur.total_jour = 24
        return one_utilisateur
      })
  }
  ngOnInit(): void {
  }
  clique(one_utilisateur: any) {
    one_utilisateur.checked = !(one_utilisateur.checked || false)
  }
}
