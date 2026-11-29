import {ChangeDetectionStrategy, Component} from '@angular/core';
import {ModalComponent} from '@mean-stream/ngbx';

@Component({
  selector: 'nestx-example-modal',
  templateUrl: './example-modal.component.html',
  styleUrls: ['./example-modal.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ModalComponent],
})
export class ExampleModalComponent {}
