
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
