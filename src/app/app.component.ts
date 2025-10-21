// import { Component } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BoothService } from './services/booth.service';
import { Booth } from './models/booth.model';
import { AddBoothComponent } from './components/add-booth/add-booth.component';
import { BoothCardComponent } from './components/booth-card/booth-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, AddBoothComponent, BoothCardComponent],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit{
  title = 'game-booth-front';
   booths: Booth[] = [];

  constructor(private boothService: BoothService) {}

  ngOnInit() {
    this.loadBooths();
  }

  loadBooths() {
    this.boothService.getBooths().subscribe(data => this.booths = data);
  }

  // onBoothAdded(newBooth: Booth) {
  //   this.boothService.addBooth(newBooth).subscribe(() => {
  //     this.loadBooths();
  //   });
  // }
  onBoothAdded(newBooth: Booth) {
  this.boothService.addBooth(newBooth).subscribe((createdBooth) => {
    this.booths.push(createdBooth);
  });
}
}
