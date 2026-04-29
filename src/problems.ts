function calculateTotal(array: number[]): number {
    return array.reduce((a, b) => a + b, 0);
}

console.log(calculateTotal([1, 2, 3, 4]));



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
