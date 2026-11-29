import {Component, ChangeDetectionStrategy} from '@angular/core';
import {ModalComponent} from '@nestx/ngbx';

@Component({
  selector: 'nestx-example-modal',
  templateUrl: './example-modal.component.html',
  styleUrls: ['./example-modal.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ModalComponent],
})
export class ExampleModalComponent {}
