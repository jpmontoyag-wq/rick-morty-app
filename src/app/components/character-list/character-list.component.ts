import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CharacterService, Character } from '../../services/character.service';
import { CharacterCardComponent } from '../character-card/character-card.component';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CharacterCardComponent],
  providers: [CharacterService],
  templateUrl: './character-list.component.html',
  styleUrls: ['./character-list.component.scss']
})
export class CharacterListComponent implements OnInit {
  characters: Character[] = [];
  isLoading = true;
  error: string | null = null;
  currentPage = 1;
  totalPages = 1;
  searchQuery = '';

  constructor(private characterService: CharacterService) {}

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.isLoading = true;
    this.error = null;

    this.characterService.getCharacters(this.currentPage).subscribe({
      next: (response: any) => {
        this.characters = response.results;
        this.totalPages = response.info.pages;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading characters:', error);
        this.error = 'Failed to load characters. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  searchCharacters(): void {
    if (!this.searchQuery.trim()) {
      this.currentPage = 1;
      this.loadCharacters();
      return;
    }

    this.isLoading = true;
    this.error = null;

    this.characterService.searchCharacters(this.searchQuery).subscribe({
      next: (response: any) => {
        this.characters = response.results;
        this.totalPages = response.info.pages;
        this.currentPage = 1;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error searching characters:', error);
        this.error = `No characters found matching "${this.searchQuery}".`;
        this.characters = [];
        this.isLoading = false;
      }
    });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadCharacters();
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadCharacters();
    }
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadCharacters();
    }
  }
}
