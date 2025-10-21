import { Component, Input, OnDestroy } from '@angular/core';
import { BoothService } from '../../services/booth.service';
import { Booth } from '../../models/booth.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booth-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booth-card.component.html'
})
export class BoothCardComponent implements OnDestroy {
  @Input() booth!: Booth;
  showPopup = false;
  customerName = '';
  hours = 1;
  timer?: any;

  constructor(private boothService: BoothService) {}

  openSessionPopup() {
    this.showPopup = true;
  }

  startSession() {
    this.boothService.startSession(this.booth.id, { customerName: this.customerName, hours: this.hours }).subscribe(() => {
      this.booth.isRunning = true;
      this.booth.remainingSeconds = this.hours * 3600;
      this.showPopup = false;
      this.startTimer();
      this.booth.totalSeconds = this.hours * 3600;
    });
  }

  startTimer() {
    this.timer = setInterval(() => {
      if (this.booth.remainingSeconds && this.booth.remainingSeconds > 0) {
        this.booth.remainingSeconds--;
      } else {
        this.stopSession();
        alert(`The session for ${this.booth.boothName} has ended.`);
      }
    }, 1000);
  }

  stopSession() {
  // Calculate time played before stopping
  const totalPlayedSeconds = (this.booth.totalSeconds || 0) - (this.booth.remainingSeconds || 0);
  const playedHours = totalPlayedSeconds / 3600;
  const amountToPay = playedHours * this.booth.pricePerHour;

  // Call backend stop API
  this.boothService.stopSession(this.booth.id).subscribe(() => {
    this.booth.isRunning = false;
    if (this.timer) clearInterval(this.timer);

    // ✅ Show payment popup
    alert(
      `Booth "${this.booth.boothName}" session stopped.\n` +
      `Time played: ${this.formatTime(totalPlayedSeconds)}\n` +
      `Amount to pay: Rs. ${amountToPay.toFixed(2)}`
    );
  });
}


  formatTime(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m}m ${s}s`;
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }
}
