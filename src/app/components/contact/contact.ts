import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {ContactService} from '../../services/contact-service';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact implements OnInit{

  private router = inject(Router);
  private contactService = inject(ContactService);
  private destroyRef = inject(DestroyRef);
  public isHidden = false;

  contactForm = new FormGroup({
    prenom : new FormControl('',Validators.required),
    nom : new FormControl('',Validators.required),
    age : new FormControl(undefined),
    cacherMail : new FormControl(this.isHidden),
    email : new FormControl('',[Validators.required,Validators.email]),
    commentaire : new FormControl('',Validators.required),
  })

  public ngOnInit() {
    this.contactForm.get("cacherMail")?.valueChanges.pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(val =>
    {
      if (val){
        this.contactForm.get("email")?.clearValidators();
        this.contactForm.get("email")?.setValue('');
        this.isHidden = true;
      }else {
        this.contactForm.get("email")?.setValidators([Validators.required,Validators.email]);
        this.contactForm.get("email")?.setValue('');
        this.isHidden = false;
      }
      this.contactForm.get("email")?.updateValueAndValidity();
    })
  }

  public onSubmit(){
    if(this.contactForm.value.prenom){
      this.contactService.contactInfo.prenom = this.contactForm.value.prenom;
    }
    if(this.contactForm.value.nom){
      this.contactService.contactInfo.nom = this.contactForm.value.nom;
    }
    if(this.contactForm.value.age){
      this.contactService.contactInfo.age = this.contactForm.value.age;
    }else{
      this.contactService.contactInfo.age = undefined;
    }
    if(this.contactForm.value.email){
      this.contactService.contactInfo.email = this.contactForm.value.email;
    }else{
      this.contactService.contactInfo.email = '';
    }
    if(this.contactForm.value.commentaire){
      this.contactService.contactInfo.commentaire = this.contactForm.value.commentaire;
    }
    alert("Le formulaire est valide");
    this.router.navigate(['/']);
  }
}
