import { Component, inject, ChangeDetectionStrategy, OnInit, signal } from '@angular/core';
import { Pokemon } from '../pokemon';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pokemon-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './pokemon-form.html',
  styleUrl: './pokemon-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PokemonForm implements OnInit {
  private formBuilder = inject(FormBuilder);
  pokemonService = inject(Pokemon);
  editingId = signal<string | null>(null);

  pokemonForm = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    level: [1, [Validators.required, Validators.min(1)]],
    type: ['', Validators.required],
    nature: ['', Validators.required]
  });

  ngOnInit() {
    this.pokemonService.fetchPokemon();
  }

  deletePokemon(id: string) {
    if(confirm("Are you sure you want to release this pokemon?")) {
      this.pokemonService.deletePokemon(id);
    }
    this.pokemonService.fetchPokemon();
  }

  startedit(pokemon: any) {
    this.editingId.set(pokemon._id);
    this.pokemonForm.patchValue(pokemon);
  }

  cancelEdit() {
    this.editingId.set(null);
    this.pokemonForm.reset();
  }

  onSubmit() {
    if (this.pokemonForm.invalid) return;

    const data = this.pokemonForm.getRawValue();
    const id = this.editingId();

    if(id) {
      this.pokemonService.updatePokemon(id, data).subscribe({
        next: () => {
          this.pokemonService.fetchPokemon();
          this.cancelEdit();
        },
        error: (err) => console.error('Update Failed!', err)
      })
    } else {
      this.pokemonService.savePokemon(data).subscribe({
        next: () => {
          this.pokemonService.fetchPokemon();
          this.pokemonForm.reset();
        },
        error: (err) => console.error('Save Failed', err)
      });
    }
  }
}