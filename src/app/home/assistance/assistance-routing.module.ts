import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListDocumentationComponent } from './documentation/list-documentation/list-documentation.component';
import { ListFaqComponent } from './faq/list-faq/list-faq.component';
import { ListTicketCommentsComponent } from './ticket-comments/list-ticket-comments/list-ticket-comments.component';
import { ListTicketsComponent } from './tickets/list-tickets/list-tickets.component';
import { ListMessageComponent } from './message/list-message/list-message.component';

const routes: Routes = [
  { path: "", redirectTo: "documentation", pathMatch: "full" },
  { path: "documentation", component: ListDocumentationComponent },
  { path: "faq", component: ListFaqComponent },
  { path: "ticket_comments", component: ListTicketCommentsComponent },
  { path: "tickets", component: ListTicketsComponent },
  { path: "conversation", component: ListMessageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }