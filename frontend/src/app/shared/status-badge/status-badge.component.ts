import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  status = input.required<string>();

  private labels: Record<string, string> = {
    pending: 'Në pritje',
    approved: 'Aprovuar',
    rejected: 'Refuzuar',
    cancelled: 'Anuluar',
  };

  label = computed(() => this.labels[this.status()] ?? this.status());
booking: any;
}