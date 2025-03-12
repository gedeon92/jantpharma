import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
// import * as Papa from 'papaparse';
import * as XLSX from 'xlsx';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-importation',
  templateUrl: './importation.component.html',
  styleUrl: './importation.component.scss'
})
export class ImportationComponent {

  csvData: any = [];
  excelData: any = [];
  onFileChange(event: any) {
    const file = event.target.files[0];
    const fileExtension = file.name.split('.').pop();

    if (fileExtension === 'csv') {
      // this.parseCSV(file);
      alert('Essayez avec un fichier excel');
    } else if (fileExtension === 'xls' || fileExtension === 'xlsx') {
      this.parseExcel(file);
      // alert('Excel.');
    } else {
      alert('Veuillez importer un fichier Excel.');
    }
  }


  parseExcel(file: File) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      this.excelData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    };
    reader.readAsArrayBuffer(file);
  }
}
