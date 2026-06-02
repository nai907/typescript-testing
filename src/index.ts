export function merge(collection_1: number[],collection_2: number[],collection_3: number[]): number[] {
  const finalArray: number[] = [];
  let i=0;
  let j=collection_2.length-1;
  let k=0;
  while(i<collection_1.length || j>=0 || k<collection_3.length){
    let a1: number;
    let a2: number;
    let a3: number;
    if (i<collection_1.length) {
        a1 = collection_1[i];
    }
    else {
        a1 = Infinity
    }
    if (j>=0) {
        a2 = collection_2[j];
    }
    else {
        a2 = Infinity
    }
    if (k<collection_3.length) {
        a3 = collection_3[k];
    }
    else {
        a3 = Infinity
    }
    const min = Math.min(a1,a2,a3);
    finalArray.push(min);
    if (min===a1) {
        i++;
    }
    else if (min===a2){
        j--;
    }
    else {
        k++;
    }
  }
  return finalArray;
}