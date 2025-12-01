
import { Component } from '@angular/core';
import { isMutant } from '../../utils/mutant-detector';

@Component({
  selector: 'app-dna-check',
  templateUrl: './dna-check.component.html',
  styleUrls: ['./dna-check.component.css']
})
export class DnaCheckComponent {
  dnaText = '';
  result: boolean | null = null;

  validate() {
    const dna = this.dnaText.split(',').map(x => x.trim().toUpperCase());
    this.result = isMutant(dna);
  }
}
