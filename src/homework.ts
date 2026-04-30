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
    if (this.speed > 0) this.speed -= 10;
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

// Masala 10: Shart Turlari
console.log("\nMasala 10:\n");

type IsString<T> = T extends string ? true : false;

type GetType<T> = T;

function getValue(el: unknown): unknown {
  return typeof el;
}

type TestString = IsString<"hello">; // true
type TestNumber = IsString<42>; // false

// const a: TestString = true; // Ок
// const b: TestString = false; // Error
// const c: TestNumber = false; // Ок
// const d: TestNumber = true; // Error

const str: GetType<"hello"> = "hello";
const num: GetType<42> = 42;

console.log(getValue(1917));
console.log(getValue("hi"));
console.log(
  getValue((val: number): number => {
    return val * num;
  }),
);

// Masala 11: Yuqori Tartibi Funktsiyalar
console.log("\nMasala 11:\n");

function createMultiplier(num: number): Function {
  return (val: number): number => {
    return val * num;
  };
}

function compose(fun1: Function, fun2: Function): Function {
  return (num1: number, num2: number): number => {
    return fun1(fun2(num1, num2));
  };
}

function curry(fun: Function): Function {
  return (num1: number): Function => {
    return (num2: number): number => {
      return fun(num1, num2);
    };
  };
}

const doubler = createMultiplier(2);
console.log(doubler(5)); // Natija: 10

const add = (a: number, b: number) => a + b;
const multiply = (a: number) => a * 2;
const addThenMultiply = compose(multiply, add);
console.log(addThenMultiply(2, 3)); // Natija: 10

const curriedAdd = curry(add);
console.log(curriedAdd(5)(3)); // Natija: 8

// Masala 12: Xato Boshqaruvi
console.log("\nMasala 12:\n");

function parseJSON(val: string): object {
  try {
    return JSON.parse(val);
  } catch (error) {
    throw new ValidationError("Noto'g'ri JSON formati", "json_string");
  }
}

class ValidationError extends Error {
  constructor(
    public message: string,
    public field?: string,
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

try {
  const data = parseJSON('{"name": "Ali"}');
  console.log(data); // Natija: { name: "Ali" }
} catch (error) {
  if (error instanceof ValidationError) {
    console.log("JSON noto'g'ri formatda");
  }
}

try {
  const data = parseJSON('{"name""Ali"}');
  console.log(data); // Natija: JSON noto'g'ri formatda
} catch (error) {
  if (error instanceof ValidationError) {
    console.log("JSON noto'g'ri formatda");
  }
}

// Masala 13: Tip Tahlili
console.log("\nMasala 13:\n");

function isArraye(arr: any): boolean {
  return Array.isArray(arr);
}

function isObject(obj: any): boolean {
  return typeof obj === "object";
}

function getValueType(el: unknown): unknown {
  return typeof el;
}

console.log(isArraye([1, 2, 3])); // Natija: true
console.log(isObject({ name: "Ali" })); // Natija: true
console.log(getValueType("hello")); // Natija: "string"
console.log(getValueType(42)); // Natija: "number"

// Masala 14: Destructuring
console.log("\nMasala 14:\n");

function printUserInfo({
  name,
  age,
  city,
}: {
  name: string;
  age: number;
  city: string;
}): void {
  console.log(`${name}, ${age} yosh, ${city} dan`);
}

function swapValues<T>(a: T, b: T): [T, T] {
  return [b, a];
}

function mergeObjects(dict1: object, dict2: object): object {
  return { ...dict1, ...dict2 };
}

const user = { name: "Ali", age: 25, city: "Tashkent" };
printUserInfo(user); // Natija: "Ali, 25 yosh, Tashkent dan"

let a = 5,
  b = 10;
[a, b] = swapValues(a, b);
console.log(a, b); // Natija: 10 5

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
console.log(mergeObjects(obj1, obj2)); // Natija: { a: 1, b: 2, c: 3, d: 4 }

// Masala 15: Rekursiv Funktsiyalar Generiklar bilan
console.log("\nMasala 15:\n");

function flattenArray<T>(arr: T[]): T[] {
  return arr.flat(Infinity) as T[];
}

function findValue(dict: Record<string, any>, key: string): any {
  if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];

  for (let k in dict) {
    if (typeof dict[k] === "object" && dict[k] !== null) {
      const result = findValue(dict[k], key);
      if (result !== undefined) return result;
    }
  }

  return undefined;
}

function countDepth(arr: any[]) {
  if (!Array.isArray(arr)) return 0;

  let maxSubDep = 0;

  for (const element of arr) {
    maxSubDep = Math.max(maxSubDep, countDepth(element));
  }

  return 1 + maxSubDep;
}

const nested = [1, [2, [3, [4, 5]]]];
console.log(flattenArray(nested)); // Natija: [1, 2, 3, 4, 5]

const obj = { a: { b: { c: "qiymat" } } };
console.log(findValue(obj, "c")); // Natija: "qiymat"

console.log(countDepth([[1, [2, [3]]]])); // Natija: 4

// Masala 16: Pollyfill va Shunt
console.log("\nMasala 16:\n");

function myMap<T, R>(num: T[], fun: (item: T, index: number) => R): R[] {
  return num.map(fun);
}

function myFilter<T, R>(num: T[], fun: (item: T, index: number) => R): T[] {
  return num.filter(fun);
}

function myFind<T, R>(
  num: T[],
  fun: (item: T, index: number) => R,
): T | undefined {
  return num.find(fun);
}

const numbers = [1, 2, 3, 4, 5];

const doubled = myMap(numbers, (x) => x * 2);
console.log(doubled); // Natija: [2, 4, 6, 8, 10]

const evens = myFilter(numbers, (x) => x % 2 === 0);
console.log(evens); // Natija: [2, 4]

const found = myFind(numbers, (x) => x > 3);
console.log(found); // Natija: 4
