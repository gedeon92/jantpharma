import { Pipe, PipeTransform } from '@angular/core';
import { marked } from 'marked';
import {DOMPurify} from 'dompurify';

@Pipe({
  name: 'formattage',
  standalone: true
})
export class FormattagePipe implements PipeTransform {

  transform(value: string): any {
    if (!value) {
      return '';
    }
    const html = marked(value);
    return html;
  }
}
