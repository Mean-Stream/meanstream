import {Component, computed, inject, input, signal, Type} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NgbTooltip} from '@ng-bootstrap/ng-bootstrap';
import {validate, ValidationError} from 'class-validator';
import {FormsService} from '../forms.service';
import {InputProperties, ValidationFormOptions} from '../input-properties.interface';

@Component({
  selector: 'ngbx-validator-form',
  templateUrl: './validator-form.component.html',
  styleUrls: ['./validator-form.component.css'],
  imports: [NgbTooltip, FormsModule],
})
export class ValidatorFormComponent<T extends object> {
  type = input<Type<T>>();
  model = input.required<T>();
  options = input<ValidationFormOptions<T>>();

  fields = computed(() =>
    this.formsService.parse(
      this.type() || (this.model().constructor as Type<T>),
      this.options()
    )
  );
  errors = signal<Partial<Record<keyof T, string[]>>>({});

  private formsService = inject(FormsService);

  async validateAll(): Promise<ValidationError[]> {
    const model = this.model();
    for (const field of this.fields()) {
      model[field.id] = this.formsService.coerce(field.type, model[field.id]);
    }
    const errors = await validate(model);
    this.addErrors(errors);
    return errors;
  }

  async validate(field: InputProperties<T>): Promise<ValidationError[]> {
    const property = field.id;
    const model = this.model();
    model[property] = this.formsService.coerce(field.type, model[property]);

    const allErrors = await validate(model);
    const fieldErrors = allErrors.filter(e => e.property === property);
    this.addErrors(fieldErrors);
    return fieldErrors;
  }

  private addErrors(errors: ValidationError[]) {
    this.errors.update(current => {
      const updated = {...current};
      for (const error of errors) {
        updated[error.property as keyof T] = Object.values(
          error?.constraints || {}
        );
      }
      return updated;
    });
  }
}
