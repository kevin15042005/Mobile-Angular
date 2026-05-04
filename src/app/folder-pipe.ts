import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'folder'
})
export class FolderPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
