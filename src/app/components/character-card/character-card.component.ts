import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Character } from '../../services/character.service';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './character-card.component.html',
  styleUrls: ['./character-card.component.scss']
})
export class CharacterCardComponent {
  @Input() character!: Character;

  getStatusClass(): string {
    switch (this.character.status) {
      case 'Alive':
        return 'alive';
      case 'Dead':
        return 'dead';
      default:
        return 'unknown';
    }
  }
}
