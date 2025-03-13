import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-depense-par-assurance',
  templateUrl: './depense-par-assurance.component.html',
  styleUrl: './depense-par-assurance.component.scss'
})
export class DepenseParAssuranceComponent {

}
