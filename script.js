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
        let currentLoad = this.length() / this.capacity;
        let newBuckets = [];
        if(currentLoad >= this.loadfactor) {
            this.capacity = this.capacity * 2;
            for(let i = 0; i < this.capacity; i++) {
                let newArray = [];
                newBuckets.push(newArray);
            }
            this.buckets.forEach((bucket) => {
                for(let i = 0; i < bucket.length; i++) {
                    let newIndex = this.hash(bucket[i].key) % this.capacity;
                    newBuckets[newIndex].push(bucket[i]);
                }
            })
            this.buckets = newBuckets;
        }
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

    get(key) {
        let hashCode = this.hash(key);
        let bucket = this.buckets[hashCode];

        for(let i = 0; i < bucket.length; i++) {
            if(bucket[i].key === key) {
                return bucket[i].value;
            }
        }
        return null;
    }

    has(key) {
        let hashCode = this.hash(key);
        let bucket = this.buckets[hashCode];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i].key === key) {
                return true;
            }
        }
        return false;
    }

    remove(key) {
        let hashCode = this.hash(key);
        let bucket = this.buckets[hashCode];

        for(let i = 0; i < bucket.length; i++){
            if(bucket[i].key === key) {
                bucket.splice(i, 1);
                return true;
            }
        }
        return false;
    }

    length() {
        let total = 0;
        this.buckets.forEach((bucket) => {
            total += bucket.length;
        });
        return total;
    }

    clear() {
        this.buckets.forEach((bucket) => {
            bucket.length = 0;
        })
    }

    keys() {
        let keyArray = [];
        this.buckets.forEach((bucket) => {
            for(let i = 0; i < bucket.length; i++) {
                keyArray.push(bucket[i].key);
            }
        })
        return keyArray;
    }

    values() {
        let valueArray = [];
        this.buckets.forEach((bucket) => {
            for(let i = 0; i < bucket.length; i++) {
                valueArray.push(bucket[i].value);
            }
        })
        return valueArray;
    }

    entries() {
        let entriesArray = [];
        this.buckets.forEach((bucket) => {
            for(let i = 0; i < bucket.length; i++) {
                let pairArray = [];
                pairArray.push(bucket[i].key);
                pairArray.push(bucket[i].value);
                entriesArray.push(pairArray);
            }
        })
        return entriesArray;
    }
}

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(test.length());

test.set('apple', 'green');
console.log(test.get('apple'));

console.log(test.length());
console.log(test.capacity);
test.set('banana', 'green');
console.log(test.get('banana'));