import { Component, signal } from "@angular/core";

@Component ({
    selector: 'app-hello-team',
    templateUrl: './hello-team.html',
    styleUrl: './hello-team.scss'
})

export class HelloTeam {
    emriEkipit = signal('Ekipi Alfa');
    anetaret: { emri: string; roli: string }[] = [{
        emri: 'Deliza', roli: 'Menaxher'
    }];
    ndryshoEmrin() {
        this.emriEkipit.set('Ekipi Alfa')
    }
};