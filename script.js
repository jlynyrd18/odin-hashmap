// if(index < 0 || index >= buckets.length){
//     throw new Error("Trying to access index out of bounds");
// }

class HashMap {
    constructor() {
        this.loadfactor = 0.75;
        this.capacity = 16;
        this.buckets = [[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[]];
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for(let i = 0; i < key.length; i++){
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % this.capacity;
        }
        return hashCode;
    }

    set(key, value) {
        let hashCode = this.hash(key);
        let bucket = this.buckets[hashCode];
        let found = false;
        if(bucket.length === 0) {
            bucket.push({key, value});
        }else {
            for(let i = 0; i < bucket.length; i++) {
                if(bucket[i].key === key) {
                    bucket[i].value = value;
                    found = true;
                }
            }
            if(found === false) {
                    bucket.push({key, value});
                }
        }
    }

    
}

const test = new HashMap();

console.log(test.hash('apple'));
// test.set('banana', 'yellow');
// test.set('carrot', 'orange');
// test.set('dog', 'brown');
// test.set('elephant', 'gray');
// test.set('frog', 'green');
// test.set('grape', 'purple');
// test.set('hat', 'black');
// test.set('ice cream', 'white');
// test.set('jacket', 'blue');
// test.set('kite', 'pink');
// test.set('lion', 'golden');