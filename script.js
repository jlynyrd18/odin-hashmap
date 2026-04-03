if(index < 0 || index >= buckets.length){
    throw new Error("Trying to access index out of bounds");
}

class HashMap {
    constructor() {
        loadfactor = 0.75;
        capacity = 16;
    }
    
}