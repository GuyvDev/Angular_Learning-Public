import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'camelToTitle'
})
export class CamelToTitlePipe implements PipeTransform {

  transform(value: string) {
    let newVal = value.replace(/([A-Z])/g, ' $1').replace(/([a-z][0-9])/g, ' $1');
    newVal = newVal.charAt(0).toUpperCase() + newVal.slice(1);
    return newVal;
  }
}