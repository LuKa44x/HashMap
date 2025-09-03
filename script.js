

export class hashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.size=0;
        this.buckets = new Array(this.capacity).fill(null);
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        return hashCode;

    }

    set(key, value) {
        let found = false;
        let index = Math.abs(this.hash(key)) % this.capacity; //math.abs for negative numbers
        console.log(index);
        if (this.buckets[index] === null) {
            this.buckets[index] = [];
            this.buckets[index].push({ key, value });

        }
        for (let element of this.buckets[index]) { //for > of foreach cuz i can use break; for time efficiency
            if (element.key === key) {
                element.value = value;
                found = true;
                break;
            }
        };
        if (!found) {
            //linked list
            console.log("linked list");
            this.buckets[index].push({ key, value });
            this.size = (this.size || 0) + 1; // incremento size
        }


        if (this.size / this.capacity > this.loadFactor) {
            this.resize();
        }

        return this.buckets;  //returning this just to test it in the console
    }

    get(key) {
        for (let element of this.buckets) {
            if (element === null) continue;
            //console.log(element);
            const index = element.findIndex(e => e.key === key);
            
            if (index !== -1) return element[index].value; //-1 if no match
        } return null;
    }

    has(key) {
        for (let element of this.buckets) {
            if (element === null) continue;
            //console.log(element);
            const a = element.find(e => e.key === key);

            if (a) return true;

        } return false;
    }
    remove(key) {
        for (let element of this.buckets) {
            if (element === null) continue;
            //console.log(element);
            const index = element.findIndex(e => e.key === key);
            debugger;
            if (index !== -1) {
                element.splice(index,1);
                return true;
            }
        } return false;
    }

    length(){
        let count=0;
        for (let element of this.buckets) {
            if (element === null) continue;
            for(let e of element){
                count++;
            }
        }
        return count;
    }

    clear(){
        this.buckets.fill(null);
        return this.buckets;
    }
    keys(){
        let showKeys=[];
        for (let element of this.buckets) {
            if (element === null) continue;
            for(let e of element){
                showKeys.push(e.key);
            }
            }
            return showKeys;
    }
    values(){
        let showValues=[];
        for (let element of this.buckets) {
            if (element === null) continue;
            for(let e of element){
                showValues.push(e.value);
            }
            }
            return showValues;
    }
    entries(){
        let showEntries=[];
        for (let element of this.buckets) {
            if (element === null) continue;
            for(let e of element){
                showEntries.push([e.key, e.value]);
            }
            }
            return showEntries;
    }

    resize() {
        const oldBuckets = this.buckets;
        this.capacity *= 2;
        this.buckets = Array(this.capacity).fill(null).map(() => []);
        this.size = 0;

        for (let bucket of oldBuckets) {
            if (!bucket) continue;
            for (let entry of bucket) {
                this.set(entry.key, entry.value); // usa set() per reinserire
            }
        }
    }
}
