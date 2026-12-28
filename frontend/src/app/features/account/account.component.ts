import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService, AuthUser } from '../../core/services/auth.services';

@Component({
  selector: 'app-account',
  imports: [FormsModule, RouterLink, AvatarModule, ButtonModule, CardModule, InputTextModule, TagModule, ToggleSwitchModule],
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss',
})
export class AccountComponent {
  private auth = inject(AuthService);
  private readonly celesiShtese = `account-${this.auth.getUserId()}`;
  private ruajtur = this.ndertoj(this.auth.user());
  profili = { ...this.ruajtur };
  mesazhi = '';
  readonly sot = new Date().toLocaleDateString('de-DE');

  readonly preferencat = [
    { celesi: 'emailAktiv', ikona: 'pi-envelope', emri: 'Njoftimet me Email' },
    { celesi: 'rezervime', ikona: 'pi-bell', emri: 'Njoftimet për rezervimet e reja' },
    { celesi: 'sms', ikona: 'pi-comment', emri: 'Kujtesa 1 orë para rezervimit (SMS)' },
    { celesi: 'dyFaktore', ikona: 'pi-lock', emri: 'Autentifikimi me Dy Faktorë (2FA)' },
  ] as const;

  constructor() {
    this.auth.me().subscribe({
      next: (user) => {
        this.ruajtur = this.ndertoj(user);
        this.profili = { ...this.ruajtur };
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
    const { emri, mbiemri, numriitelefoni, id, email, ...shtese } = this.profili;
    if (!emri.trim() || !mbiemri.trim()) {
      this.mesazhi = 'Emri dhe mbiemri janë të detyrueshëm.';
      return;
    }

    this.auth.updateMe({ emri, mbiemri, numriitelefoni }).subscribe({
      next: (user) => {
        localStorage.setItem(this.celesiShtese, JSON.stringify(shtese));
        this.ruajtur = this.ndertoj(user);
        this.profili = { ...this.ruajtur };
        this.mesazhi = 'Ndryshimet u ruajtën.';
      },
      error: () => (this.mesazhi = 'Ndryshimet nuk u ruajtën.'),
    });
  }

  anulo(): void {
    this.profili = { ...this.ruajtur };
    this.mesazhi = '';
  }

  ndryshoFjalekalimin(): void {
    this.mesazhi = 'Ndryshimi i fjalëkalimit ende nuk është lidhur me backend.';
  }

  private ndertoj(user: AuthUser | null) {
    let shtese: Record<string, unknown> = {};
    try {
      shtese = JSON.parse(localStorage.getItem(this.celesiShtese) ?? '{}') as Record<string, unknown>;
    } catch {
      shtese = {};
    }

    return {
      fakulteti: '',
      viti: '',
      emailAktiv: false,
      rezervime: false,
      sms: false,
      dyFaktore: false,
      ...shtese,
      id: user?.id,
      emri: user?.emri ?? '',
      mbiemri: user?.mbiemri ?? '',
      email: user?.email ?? '',
      numriitelefoni: user?.numriitelefoni ?? '',
    };
  }
}