import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-assistance',
  standalone: true, // Composant autonome
  imports: [RouterModule,NgbDropdownModule],
  templateUrl: './assistance.component.html',
  styleUrls: ['./assistance.component.css']
})
export class AssistanceComponent {
  menu:any={
    titre:"Menu",
    items:[
      {libelle:"Documentation",path:"/assistance/documentation"},
{libelle:"Faq",path:"/assistance/faq"},
{libelle:"TicketComments",path:"/assistance/ticket_comments"},
{libelle:"Tickets",path:"/assistance/tickets"}
    ]
  }
}
