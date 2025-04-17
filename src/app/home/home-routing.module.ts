import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListutilisateurComponent } from './parametrage/utilisateur/list-utilisateur/list-utilisateur.component';
import { ProfilComponent } from './parametrage/utilisateur/profil/profil.component';
import { ListPrivilegeComponent } from './parametrage/privilege/list-privilege/list-privilege.component';
import { ListEntrepriseComponent } from './entreprise/list-entreprise/list-entreprise.component';
import { ListRappelComponent } from './parametrage/rappel/list-rappel/list-rappel.component';

const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "utilisateur" },
  { path: "utilisateur", component: ListutilisateurComponent },
  { path: "profil", component: ProfilComponent },
  { path: "privilege", component: ListPrivilegeComponent },
  { path: "entreprise", component: ListEntrepriseComponent },
  { path: "rappel", component: ListRappelComponent },
  {
    path: "facturation",
    children: [
      {
        path: "",
        loadChildren: () => import("./facturation/facturation.module").then((m) => m.FacturationModule)
      }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
