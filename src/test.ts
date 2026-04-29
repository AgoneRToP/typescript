let num: Number = 20;

let str: String = "my day";

let bln: Boolean = true;

let big: BigInt = 123456789n;

// null type

let gender: null | String = null;

gender = "Male";

// symbol type

let unique: Symbol = Symbol("asdfgh");

// object types

function showAddress({ street, home }: { street: String; home?: Number }) {
  return `${street} - ${home}`;
}

// union tipes

let userId: Number | String | Boolean = "asdfgyuk";

userId = 12;

// arey type

let nums: Number[] = [1, 2, 3, 4];

let mixedArr: (Number | String)[] = [1, 2, 3, "4", "o"];

// tuple type

let tupleArrLeght: [Number, Number, Number] = [1, 2, 3];

let tupleArrType: [Number, String, String | Boolean] = [1, "hi", true];

// enum type

enum Roles {
  ADMIN,
  USER,
}

enum RolesAsText {
  ADMIN = "admin",
  USER = "user",
}

let user: Roles = Roles.ADMIN;

function sayHello(name: String): void {
  console.log(`Hello ${name}`);
}

function logData<T>(data: T) {
  console.log(data);
  return data;
}

function getMaxNumber<T>(array: T[]): T {
  let max = array[0];

  for (let index = 1; index < array.length; index++) {
    if (array[index] > max) max = array[index];
  }

  return max;
}

console.log(getMaxNumber<Number>([1, 2, 3, 4, 5]))

function combineObjsects<T1 extends Object, T2 extends Object>(
  obj1: T1,
  obj2: T2,
): T1 & T2 {
  return {
    ...obj1,
    ...obj2,
  };
}

console.log(combineObjsects({ name: "Alex" }, { age: 34 }));
