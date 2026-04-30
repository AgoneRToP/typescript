// function calculateTotal(array: number[]): number {
//     return array.reduce((a, b) => a + b, 0);
// }

// console.log(calculateTotal([1, 2, 3, 4]));

// function filterUsersByAge(users: User[], age: number): User[] {
//     return users.filter(user => user.age >== age)
// }

// interface User {
//     id: number;
//     name: string;
//     age: number
// }

// const users: User[] = [
//     {id: 1, name: "Alice", age: 20},
// ]

// console.log(filterUsersByAge(users, 20))

// function reverseArray<T>(array: T[]): T[] {
//   return array.reverse();
// }

// const numbers = [1, 2, 3, 4, 5];
// const reversed = reverseArray(numbers);
// console.log(reversed);

// type ValType = string | number | boolean;

// function processValue(element: ValType): ValType {
//   if (typeof element === "string") return element.toUpperCase();
//   else if (typeof element === "number") return element * 2;
//   else return !element;
// }

// console.log(processValue("hi"));
// console.log(processValue(1234));
// console.log(processValue(true));

// class Animal {
//   makeSound(): string {
//     return "Some generic animal sound";
//   }
// }

// class Dog extends Animal {
//   override makeSound(): string {
//     return "Vof-vof";
//   }
// }

// const myDog = new Dog();

// console.log(myDog.makeSound());

// abstract class Shape {
//   abstract get getArea(): string;
// }

// class Rectangle extends Shape {
//   a: number;
//   b: number;
//   constructor(a: number, b: number) {
//     super();
//     this.a = a;
//     this.b = b;
//   }

//   get getArea(): string {
//     return `Площадь прямоугольника = ${this.a * this.b}`;
//   }
// }

// const Formule = new Rectangle(10, 20);
// console.log(Formule.getArea);

class BankAccount {
  public accountNumber: string;
  private balance: number;
  protected owner: string;

  constructor(accountNumber: string, balance: number, owner: string) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.owner = owner;
  }

  deposit(amount: number): void {
    console.log(`${this.balance += amount} so'm kiritildi.`)
  }

  withdraw(amount: number): void {
    if (this.balance >= amount) console.log(`${this.balance -= amount} so'm`)
    else console.log(`Yetarli pul yo'q!`)
  }

  getBalance(): number {
    return this.balance;
  }
}

// TEST:
const account = new BankAccount("12345", 1000, "Ali");
account.deposit(500);      // "500 so'm kiritildi. Balans: 1500"
account.withdraw(200);     // "200 so'm chiqarildi. Balans: 1300"
account.withdraw(2000);    // "Yetarli pul yo'q!"
console.log(account.getBalance()); // 1300// 