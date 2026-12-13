import { Component, signal } from "@angular/core";

@Component ({
    selector: 'app-hello-team',
    templateUrl: './hello-team.component.html',
    styleUrl: './hello-team.component.scss'
})

export class HelloTeam {
    emriEkipit = signal('Ekipi Alfa');
    anetaret: { emri: string; roli: string }[] = [{
        emri: 'Deliza', roli: 'Menaxher'
    }];
    ndryshoEmrin() {
        this.emriEkipit.update(emri =>
            emri === 'Ekipi Alfa' ? 'Ekipi Beta' : 'Ekipi Alfa'
        )
    }
};