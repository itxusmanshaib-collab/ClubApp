import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, podiumOutline, trophyOutline } from 'ionicons/icons';

@Component({
  selector: 'app-player-tabs',
  standalone: true,
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, RouterLink],
  templateUrl: './player-tabs.html',
  styleUrl: './player-tabs.scss',
})
export class PlayerTabs {
  constructor() {
    addIcons({
      'person-outline': personOutline,
      'podium-outline': podiumOutline,
      'trophy-outline': trophyOutline,
    });
  }
}