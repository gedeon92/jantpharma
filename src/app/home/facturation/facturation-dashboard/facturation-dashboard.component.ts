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
    date_debut: moment().startOf('y').format('YYYY-MM-DD'),
    date_fin: moment().endOf('y').format('YYYY-MM-DD'),
    id_entreprise:this.api.current_entreprise.id_entreprise,
    changed:false
  }
  constructor(private api:ApiService){

  }
  ngOnInit(): void {
  }

  date_period_reset(){
    this.filter.date_debut= moment().startOf('y').format('YYYY-MM-DD');
    this.filter.date_fin= moment().endOf('y').format('YYYY-MM-DD');
    this.date_change(true);
  }

  date_change(data:any) {
    this.stat_changed=data
  }

}
