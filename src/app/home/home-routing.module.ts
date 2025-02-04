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
      path: "pointage",
      children: [
          {
              path: "",
              loadChildren: () => import("./pointage/pointage.module").then((m) => m.PointageModule)
          }
      ],
  },
  {
      path: "caisse",
      children: [
          {
              path: "",
              loadChildren: () => import("./caisse/caisse.module").then((m) => m.CaisseModule)
          }
      ],
  },
  {
      path: "comptabilite",
      children: [
          {
              path: "",
              loadChildren: () => import("./comptabilite/comptabilite.module").then((m) => m.ComptabiliteModule)
          }
      ],
  },
  {
      path: "facturation",
      children: [
          {
              path: "",
              loadChildren: () => import("./facturation/facturation.module").then((m) => m.FacturationModule)
          }
      ],
  },
  {
      path: "production",
      children: [
          {
              path: "",
              loadChildren: () => import("./production/production.module").then((m) => m.ProductionModule)
          }
      ],
  },
  {
    path: "centre",
    children: [
        {
            path: "",
            loadChildren: () => import("./centre/centre.module").then((m) => m.CentreModule)
        }
    ],
},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
