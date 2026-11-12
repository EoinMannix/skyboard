import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'status',
  standalone: true
})

export class StatusPipe implements PipeTransform {

  transform(status: string | string | null | undefined): string {
    
    const _isText = function (s: unknown): boolean {
      return typeof s === 'string' && s.trim() !== '';
    };

    if (status != null && _isText(status)) {

      const thisStatus = status.toLowerCase();
      let colour = 'warning';

      if (thisStatus == 'on time ' || thisStatus === 'landed'){
          colour = 'success';
      }

      else if (thisStatus === 'delayed' || thisStatus === 'cancelled'){
          colour = 'danger';
      }

      return '${colour}';
    }

    else {
      return '?';
    }

  }

}


