import {AbstractControl} from '@angular/forms';
export class Validation {
    static MatchPassword(AC: AbstractControl) {
        if (AC.get('password') && AC.get('confirmPassword')) {
            const password = (AC.get('password') as AbstractControl).value;
            const confirmPassword = (AC.get('confirmPassword') as AbstractControl).value;
            if (password !== confirmPassword) {
                (AC.get('confirmPassword') as AbstractControl).setErrors( {MatchPassword: true} );
            } else {
                return null;
            }
        }
    }
}
