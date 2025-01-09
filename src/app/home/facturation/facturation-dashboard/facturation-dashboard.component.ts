import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';


@Component({
  selector: 'app-facturation-dashboard',
  templateUrl: './facturation-dashboard.component.html',
  styleUrl: './facturation-dashboard.component.scss'
})
export class FacturationDashboardComponent implements OnInit{
  stat_changed=false;
  filter: any = {
    date_debut: this.api.format_current_date().jma3,
    date_fin: this.api.format_current_date().jma3,
    id_entreprise:this.api.current_entreprise.id_entreprise
  }
  constructor(private api:ApiService){

  }
  ngOnInit(): void {
  }

  date_period_reset(){
    this.filter.date_debut= this.api.format_current_date().jma3;
    this.filter.date_fin= this.api.format_current_date().jma3;
  }

  date_change() {
    this.stat_changed=true
  }

}
