import {AbstractControl} from '@angular/forms';
export class Validation {

    static MatchPassword(AC: AbstractControl) {
       const password = AC.get('password')!.value;
       const confirmPassword = AC.get('confirmPassword')!.value;
        if (password != confirmPassword) {
            AC.get('confirmPassword')!.setErrors( {MatchPassword: true} );
        } else {
            return null;
        }
    }
}
