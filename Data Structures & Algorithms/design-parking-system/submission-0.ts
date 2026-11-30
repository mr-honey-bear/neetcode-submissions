class ParkingSystem {
    bigLots = 0;
    mediumLots = 0;
    smallLots = 0;
    map = {};

    constructor(big: number, medium: number, small: number) {
        this.map = {
            1: big,
            2: medium,
            3: small,
        }
    }

    addCar(carType: number): boolean {
        if (this.map[carType]) {
            this.map[carType]--;
            return true;
        } else {
            return false;
        }
    }
}
