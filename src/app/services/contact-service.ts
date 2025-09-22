import { Injectable } from '@angular/core';
import {ContactInfo} from '../interfaces/contact-info';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  public contactInfo:ContactInfo = {
    prenom:'',
    nom:'',
    age:0,
    email:'',
    commentaire:'',
  };
}
