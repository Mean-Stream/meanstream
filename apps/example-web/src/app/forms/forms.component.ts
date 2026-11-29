import {JsonPipe} from '@angular/common';
import {Component, signal, viewChildren} from '@angular/core';
import {ValidatorFormComponent} from '@mean-stream/ngbx';
import {Person} from './person';

@Component({
  selector: 'nestx-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.css'],
  imports: [ValidatorFormComponent, JsonPipe],
})
export class FormsComponent {
  readonly Person = Person;

  person = signal(new Person());

  forms = viewChildren(ValidatorFormComponent);

  validate() {
    for (const form of this.forms()) {
      form.validateAll();
    }
  }
}
