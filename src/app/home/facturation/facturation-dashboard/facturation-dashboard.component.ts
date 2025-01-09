import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';
import moment from 'moment';


@Component({
  selector: 'app-facturation-dashboard',
  templateUrl: './facturation-dashboard.component.html',
  styleUrl: './facturation-dashboard.component.scss'
})
export class FacturationDashboardComponent implements OnInit{
  stat_changed=false;
  filter: any = {
    date_debut: moment().startOf('y').format('DD-MM-YYYY'),
    date_fin: moment().endOf('y').format('DD-MM-YYYY'),
    id_entreprise:this.api.current_entreprise.id_entreprise
  }
  constructor(private api:ApiService){

  }
  ngOnInit(): void {
    console.warn('filter', this.filter)
  }

  date_period_reset(){
    this.filter.date_debut= moment().startOf('y').format('DD-MM-YYYY');
    this.filter.date_fin= moment().endOf('y').format('DD-MM-YYYY');
  }

  date_change() {
    this.stat_changed=true
  }

}
