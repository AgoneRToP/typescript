console.log(`
====================================================
MASALA 1 (OSON): Bank Hisobi
====================================================
`);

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
    console.log(`${(this.balance += amount)} so'm kiritildi.`);
  }

  withdraw(amount: number): void {
    if (this.balance >= amount) console.log(`${(this.balance -= amount)} so'm`);
    else console.log(`Yetarli pul yo'q!`);
  }

  get getBalance(): number {
    return this.balance;
  }
}

// TEST:
const account = new BankAccount("12345", 1000, "Ali");
account.deposit(500); // "500 so'm kiritildi. Balans: 1500"
account.withdraw(200); // "200 so'm chiqarildi. Balans: 1300"
account.withdraw(2000); // "Yetarli pul yo'q!"
console.log(account.getBalance); // 1300//

console.log(`
====================================================
MASALA 2 (OSON): Student Markasi - Getter va Setter
====================================================
`);

class MyStudent {
  public name: string;
  private _score: number;

  constructor(name: string, score: number) {
    this.name = name;
    this._score = 0;
    this.score = score;
  }

  get score(): number {
    return this._score;
  }

  set score(value: number) {
    if (0 <= value && value <= 100) this._score = value;
    else console.log("Xato: Ball 0-100 oralig'ida bo'lishi kerak!");
  }

  get grade(): string {
    if (this._score < 60) return "F";
    else if (this._score < 70) return "D";
    else if (this._score < 80) return "C";
    else if (this._score < 90) return "B";
    else return "A";
  }
}

// TEST:
const myStudent = new MyStudent("Fatima", 85);
console.log(myStudent.score); // 85
console.log(myStudent.grade); // "B"
myStudent.score = 92;
console.log(myStudent.grade); // "A"
myStudent.score = 150; // "Xato: Ball 0-100 oralig'ida bo'lishi kerak!"

console.log(`
====================================================
MASALA 3 (O'RTA): Transporti Abstrakti Klassi
====================================================
`);

abstract class Transport {
  abstract start(): void;
  abstract stop(): void;
  abstract getSpeed(): number;
}

class Car extends Transport {
  override start(): void {
    console.log("Mashina ishga tushdi");
  }

  override stop(): void {
    console.log("Mashina to'xtadi");
  }

  override getSpeed(): number {
    return 100;
  }
}

class Bicycle extends Transport {
  override start(): void {
    console.log("Velosiped ishga tushdi");
  }

  override stop(): void {
    console.log("Velosiped to'xtadi");
  }

  override getSpeed(): number {
    return 25;
  }
}

// TEST:
const car = new Car();
car.start(); // "Mashina ishga tushdi"
console.log(car.getSpeed()); // 100
car.stop(); // "Mashina to'xtadi"

const bike = new Bicycle();
bike.start(); // "Velosiped yo'lga chiqdi"
console.log(bike.getSpeed()); // 25
bike.stop(); // "Velosiped to'xtadi"

console.log(`
====================================================
MASALA 4 (O'RTA): Hayvan va Janoblar
====================================================
`);

abstract class Animal {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }

  abstract makeSound(): string;
  abstract move(): string;

  getInfo(): string {
    return `${this.name}: ${this.makeSound()} - ${this.move()}`;
  }
}

class Dog extends Animal {
  makeSound(): string {
    return "Vov-vov!";
  }

  move(): string {
    return "Kutabdi";
  }
}

class Bird extends Animal {
  makeSound(): string {
    return "Tsiritit!";
  }

  move(): string {
    return "Uchib ketdi";
  }
}

// TEST:
const dog = new Dog("Rex");
console.log(dog.getInfo()); // "Rex: Vov-vov! - Kutabdi"

const bird = new Bird("Qushnoq");
console.log(bird.getInfo()); // "Qushnoq: Tsiritit! - Uchib ketdi"

console.log(`
====================================================
MASALA 5 (O'RTA): Kompleks - Kurs Tizimi
====================================================
`);

abstract class Person {
  protected name: string;
  protected email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  abstract getRole(): string;
  abstract displayInfo(): void;
}

class Teacher extends Person {
  public subject: string;
  private _salary: number;

  constructor(name: string, email: string, subject: string, salary: number) {
    super(name, email);
    this.subject = subject;
    this._salary = 0;
    this.salary = salary;
  }

  get salary(): number {
    return this._salary;
  }

  set salary(value: number) {
    if (value >= 0) this._salary = value;
    else console.log("0 dan katta bo'lishi kerak!");
  }

  getRole(): string {
    return "O'qituvchi";
  }

  displayInfo(): void {
    console.log(`
O'qituvchi: ${this.name}
Email: ${this.email}
Fan: ${this.subject}
Maosh: ${this.salary.toLocaleString()} so'm
    `);
  }

  giveGrade(studentName: string, grade: number): void {
    console.log(
      `${this.name} o'qituvchi ${studentName}ga ${grade} baho qo'ydi.`,
    );
  }
}

class Student extends Person {
  public studentID: string;
  private _gpa: number;

  constructor(name: string, email: string, studentID: string, gpa: number) {
    super(name, email);
    this.studentID = studentID;
    this._gpa = 0;
    this.gpa = gpa;
  }

  get gpa(): number {
    return this._gpa;
  }

  set gpa(value: number) {
    if (0 <= value && value <= 4.0) this._gpa = value;
    else console.log("0-4.0 oralig'ida bo'lishi kerak!");
  }

  getRole(): string {
    return "O'quvchi";
  }

  displayInfo(): void {
    console.log(`
O'qituvchi: ${this.name}
Email: ${this.email}
ID: ${this.studentID}
GPA: ${this.gpa.toLocaleString()}
    `);
  }

  submitAssignment(subject: string): void {
    console.log(`${this.name} ${subject} fanidan topshiriq topshirdi.`);
  }
}

// TEST:
const teacher = new Teacher("Akmal", "akmal@school.uz", "Matematika", 5000000);
teacher.displayInfo();
teacher.giveGrade("Ali", 95);

const student = new Student("Zarina", "zarina@school.uz", "STU001", 3.8);
student.displayInfo();
student.submitAssignment("Geometriya");
