import {Component, inject} from '@angular/core';
import {ContactService} from '../../services/contact-service';
import {Error} from '../error/error';

@Component({
  selector: 'app-gestion',
  imports: [
    Error
  ],
  templateUrl: './gestion.html',
  styleUrl: './gestion.css'
})
export class Gestion {
  public contactService = inject(ContactService);
}
