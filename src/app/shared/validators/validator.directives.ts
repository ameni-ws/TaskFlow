import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';
import { notBlankValidator, positiveValidator } from './validators';

// The same validator functions, usable as attributes in template-driven forms.
@Directive({
  selector: '[appNotBlank][ngModel]',
  providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => NotBlank), multi: true }],
})
export class NotBlank implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    return notBlankValidator(control);
  }
}

@Directive({
  selector: '[appPositive][ngModel]',
  providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => Positive), multi: true }],
})
export class Positive implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    return positiveValidator(control);
  }
}
