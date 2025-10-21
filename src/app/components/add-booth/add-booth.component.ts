import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Booth } from '../../models/booth.model';

@Component({
  selector: 'app-add-booth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-booth.component.html'
})
export class AddBoothComponent {
  @Output() boothAdded = new EventEmitter<Booth>();

  booth: Booth = { id: 0, boothName: '', pricePerHour: 0, isRunning: false,specialFeatures:'' };

  addBooth() {
    if (!this.booth.boothName || !this.booth.pricePerHour) return;
    this.boothAdded.emit(this.booth);
    this.booth = { id: 0, boothName: '', pricePerHour: 0, isRunning: false,specialFeatures:'' };
  }
}
