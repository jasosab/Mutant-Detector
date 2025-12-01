🚀 Mutant Detector 

Detector de mutantes basado en secuencias de ADN

📌 Descripción del Proyecto

Este proyecto implementa un sistema para determinar si un humano es mutante basándose en su secuencia de ADN.

La evaluación se realiza con la función:

isMutant(dna: string[]): boolean


El ADN se representa como una matriz NxN donde cada string corresponde a una fila.
Las letras válidas son: A, T, C, G.

Un humano es mutante si se detectan más de una secuencia de cuatro letras iguales consecutivas en forma:

➡ Horizontal

⬇ Vertical

↘ Diagonal

↙ Diagonal inversa

Ejemplo mutante:

["ATGCGA","CAGTGC","TTATGT","AGAAGG","CCCCTA","TCACTG"]
// Resultado: true


Este proyecto incluye:

✔ Función isMutant optimizada
✔ Componente Angular con interfaz de usuario
✔ Servicio para validación
✔ Documentación y estructura lista para producción
✔ Diseño simple + validación en vivo

🧠 Lógica del Algoritmo

El algoritmo recorre la matriz NxN buscando secuencias consecutivas de 4 caracteres iguales en 4 direcciones:

Horizontal (→)

Vertical (↓)

Diagonal principal (↘)

Diagonal secundaria (↙)

Optimización:

Si se encuentran 2 secuencias, termina inmediatamente.

No hace comprobaciones innecesarias fuera de rango.

Solo recorre direcciones válidas.

🧩 Código del Detector de Mutantes

src/app/utils/mutant-detector.ts

export function isMutant(dna: string[]): boolean {
  const n = dna.length;
  const matrix = dna.map(r => r.split(''));
  let sequences = 0;
  const isValid = (r:number,c:number)=>r>=0&&c>=0&&r<n&&c<n;
  const dirs=[[0,1],[1,0],[1,1],[1,-1]];
  for(let r=0;r<n;r++){
    for(let c=0;c<n;c++){
      for(const[dR,dC]of dirs){
        let cnt=1, nr=r+dR, nc=c+dC;
        while(isValid(nr,nc)&&matrix[nr][nc]===matrix[r][c]){
          cnt++;
          if(cnt===4){sequences++; if(sequences>1)return true; break;}
          nr+=dR; nc+=dC;
        }
      }
    }
  }
  return sequences>1;
}

🖥️ Pantalla Angular incluida
🧪 Componente: dna-check.component.ts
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

🧪 HTML: dna-check.component.html
<h1>Detector de Mutantes</h1>
<p>Ingresa la secuencia de ADN separada por comas:</p>

<textarea [(ngModel)]="dnaText" class="input-area" rows="6"
 placeholder="ATGCGA,CAGTGC,TTATGT,AGAAGG,CCCCTA,TCACTG"></textarea>

<button class="btn" (click)="validate()">Validar ADN</button>

<div *ngIf="result !== null" class="result-box" [ngClass]="result ? 'mutant' : 'human'">
  <p *ngIf="result">Mutante ✔</p>
  <p *ngIf="!result">Humano ✖</p>
</div>


🎨 CSS: dna-check.component.css
h1 { margin-top:0; }
.input-area {
  width:100%;
  padding:12px;
  border-radius:8px;
  border:none;
  outline:none;
  background:#ffffff20;
  color:white;
}
.btn {
  margin-top:15px;
  width:100%;
  padding:12px;
  background:#4b7bec;
  border:none;
  border-radius:8px;
  color:white;
  cursor:pointer;
  font-size:16px;
  transition:0.3s;
}
.btn:hover { background:#3867d6; }
.result-box {
  margin-top:20px;
  padding:15px;
  border-radius:8px;
  font-size:18px;
  text-align:center;
}
.mutant { background:#20bf6b; }
.human { background:#eb3b5a; }

📁 Estructura del Proyecto
src/
 └── app/
      ├── utils/
      │     └── mutant-detector.ts
      ├── services/
      │     └── mutant.service.ts
      ├── pages/
      │     └── dna-check/
      │            ├── dna-check.component.ts
      │            ├── dna-check.component.html
      │            └── dna-check.component.css
      └── app.module.ts

🧪 Ejemplo de Entrada / Salida
🔹 Entrada:
["ATGCGA","CAGTGC","TTATGT","AGAAGG","CCCCTA","TCACTG"]

🔹 Salida:
true

▶️ ¿Cómo ejecutar el proyecto?
1️⃣ Clonar el repositorio
git clone https://github.com/usuario/mutant-detector-angular.git
cd mutant-detector-angular

2️⃣ Instalar dependencias
npm install

3️⃣ Ejecutar el servidor Angular
ng serve -o

🚀 Build para producción
ng build

📚 Documentación del Algoritmo
✔ Complejidad

Tiempo: O(N²)

Espacio: O(N²)

✔ Justificación

El algoritmo recorre cada celda de la matriz y evalúa solo 4 direcciones posibles sin redundancia.

✔ Razón de eficiencia

Finaliza al encontrar 2 secuencias → evita recorrer toda la matriz

No evalúa celdas fuera de rango

No procesa direcciones innecesarias

🧑‍💻 Autor

Proyecto desarrollado como parte de la Prueba Técnica – Consultor Angular. 