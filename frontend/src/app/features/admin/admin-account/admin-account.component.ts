import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService, AuthUser } from '../../../core/services/auth.services';
 
@Component({
  selector: 'app-admin-account',
  imports: [FormsModule, AvatarModule, ButtonModule, CardModule, InputTextModule, TagModule, ToggleSwitchModule],
  templateUrl: './admin-account.component.html',
  styleUrl: './admin-account.component.scss',
})
export class AdminAccountComponent {
  private auth = inject(AuthService);
 
  // Fushat që backend-i ende nuk i ruan
  private readonly celesiShtese = `admin-account-${this.auth.getUserId()}`;
  private ruajtur = this.ndertoj(this.auth.user());
  admin = { ...this.ruajtur };
  mesazhi = '';
  readonly sot = new Date().toLocaleDateString('de-DE');
 
  readonly preferencat = [
    { celesi: 'dyFaktore', ikona: 'pi-lock', emri: 'Autentifikimi me Dy Faktorë (2FA)' },
    { celesi: 'auditim', ikona: 'pi-bell', emri: 'Njoftimet për auditim të sistemit' },
    { celesi: 'kerkesa', ikona: 'pi-calendar', emri: 'Njoftimet për kërkesa të reja të rezervimit' },
    { celesi: 'sesioni', ikona: 'pi-shield', emri: 'Mbrojtja e sesionit (Auto-logout pas 30 min)' },
  ] as const;
 
  constructor() {
    this.auth.me().subscribe({
      next: (user) => {
        this.ruajtur = this.ndertoj(user);
        this.admin = { ...this.ruajtur };
      },
      error: () => (this.mesazhi = 'Të dhënat nuk u ngarkuan nga serveri.'),
    });
  }
 
  get inicialet(): string {
    return (this.ruajtur.emri.charAt(0) + this.ruajtur.mbiemri.charAt(0)).toUpperCase();
  }
 
  get emriPlote(): string {
    return `${this.ruajtur.emri} ${this.ruajtur.mbiemri}`;
  }
 
  ruaj(): void {
    const { emri, mbiemri, numriitelefoni, adresa, id, email, ...shtese } = this.admin;
    if (!emri.trim() || !mbiemri.trim()) {
      this.mesazhi = 'Emri dhe mbiemri janë të detyrueshëm.';
      return;
    }
 
    this.auth.updateMe({ emri, mbiemri, numriitelefoni, adresa }).subscribe({
      next: (user) => {
        localStorage.setItem(this.celesiShtese, JSON.stringify(shtese));
        this.ruajtur = this.ndertoj(user);
        this.admin = { ...this.ruajtur };
        this.mesazhi = 'Ndryshimet u ruajtën.';
      },
      error: () => (this.mesazhi = 'Ndryshimet nuk u ruajtën.'),
    });
  }
 
  anulo(): void {
    this.admin = { ...this.ruajtur };
    this.mesazhi = '';
  }
 
  ndryshoFjalekalimin(): void {
    this.mesazhi = 'Ndryshimi i fjalëkalimit ende nuk është lidhur me backend.';
  }
 
  private ndertoj(user: AuthUser | null) {
    let shtese = {};
    try {
      shtese = JSON.parse(localStorage.getItem(this.celesiShtese) ?? '{}');
    } catch {
      shtese = {};
    }
 
    return {
      departamenti: '',
      dyFaktore: false,
      auditim: false,
      kerkesa: false,
      sesioni: false,
      ...(shtese as object),
      id: user?.id,
      emri: user?.emri ?? '',
      mbiemri: user?.mbiemri ?? '',
      email: user?.email ?? '',
      numriitelefoni: user?.numriitelefoni ?? '',
      adresa: user?.adresa ?? '',
    };
  }
}