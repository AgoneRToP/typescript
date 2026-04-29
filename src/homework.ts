// Masala 6: Array Usullari
console.log("\nMasala 6:\n");

function double(num: number[]): number[] {
  return num.map((n) => n * 2);
}

function filterEven(num: number[]): number[] {
  return num.filter((n) => n % 2 === 0);
}

interface fullName {
  firstName: string;
  lastName: string;
}

function getFullNames(fn: fullName[]): string[] {
  return fn.map((user) => `${user.firstName} ${user.lastName}`);
}

console.log(double([1, 2, 3])); // Natija: [2, 4, 6]

console.log(filterEven([1, 2, 3, 4, 5, 6])); // Natija: [2, 4, 6]

console.log(
  getFullNames([
    { firstName: "John", lastName: "Doe" },
    { firstName: "Jane", lastName: "Smith" },
  ]),
); // Natija: ["John Doe", "Jane Smith"]

// Masala 7: Ob'ekt Manipulyatsiyasi
console.log("\nMasala 7:\n");

interface User {
  name: string;
  age: number;
  city: string;
}

function updatePerson(user: User, age: Partial<User>): User {
  return { ...user, ...age };
}

function getPersonInfo(user: User): string {
  return `Ismi: ${user.name}, Yoshi: ${user.age}, Shaxri: ${user.city}`;
}

const person = { name: "Ali", age: 25, city: "Tashkent" };
const updated = updatePerson(person, { age: 26 });
console.log(updated); // Natija: { name: "Ali", age: 26, city: "Tashkent" }

console.log(getPersonInfo(person)); // Natija: "Ismi: Ali, Yoshi: 25, Shaxri: Tashkent"

// Masala 8: Sinflar va Konstruktorlar
console.log("\nMasala 8:\n");

class Car {
  brand: string;
  model: string;
  year: number;
  speed: number;

  constructor(brand: string, model: string, year: number, speed: number) {
    ((this.brand = brand),
      (this.model = model),
      (this.year = year),
      (this.speed = speed));
  }

  accelerate(): void {
    this.speed += 10;
  }

  brake(): void {
    this.speed -= 10;
  }

  getInfo(): string {
    return `${this.brand} ${this.model} (${this.year}) - Tezlik: ${this.speed}`;
  }
}

const car = new Car("Toyota", "Camry", 2020, 0);
car.accelerate();
car.accelerate();
console.log(car.getInfo()); // Natija: "Toyota Camry (2020) - Tezlik: 20"
car.brake();
console.log(car.getInfo()); // Natija: "Toyota Camry (2020) - Tezlik: 10"

// Masala 9: Interfeyslari Kengaytirish
console.log("\nMasala 9:\n");

interface Animal {
  name: string;
  age: number;
  sound(): string;
}

interface Dog extends Animal {
  breed: string;
}

function displayDog(rex: Dog): void {
  console.log(`${rex.name} (${rex.age} yosh) - ${rex.breed} - ${rex.sound()}`);
   
}

const dog: Dog = {
  name: "Buddy",
  age: 3,
  breed: "Golden Retriever",
  sound: () => "Vov vov!",
};

displayDog(dog);
// Chop etiladi: "Buddy (3 yosh) - Golden Retriever - Vov vov!"
