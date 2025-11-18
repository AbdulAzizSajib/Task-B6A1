Q1. What are some differences between interfaces and types in TypeScript?

answer: typescript এর টাইপ সংজ্ঞায়িত করার জন্য আমরা "interface" এবং "type" ব্যবহার করি। interface সাধারণত object structure আর type সাধারণত primitive, object, union টাইপে এ ব্যাবহার করা হয়, এছাড়াও interface extend করা যায় অর্থাৎ অনেক গুলো interface কে একত্রিত করা যায়। অন্যদিকে type কে সরাসরি extend করা যায় না এইখানে intersection এবং union অপারেটর দিয়ে একত্রিত করা যায়

--- Interface ---
interface Person {
name: string;
age: number;
city: string;
}

let person: Person = {
name: "sajib",
age: 30,
city: "dhaka"
};

console.log(person.name); // sajib
console.log(person.city); // dhaka

--- Type ---

type Name = string;
type Age = number;
type IsActive = boolean;

let userName: Name = "sajib";
let userAge: Age = 25;
let status: IsActive = true;

console.log(userName); // sajib
console.log(userAge); // 25

Q2.Explain the difference between any, unknown, and never types in TypeScript.
Answer: "any" হলো typescript এর একটি special type, যখন কোনো variable type "any" দেওয়া হয় তখন typescript type-checking করা বন্ধ করে দেয়, অর্থাৎ এ variable এ যেকোনো type assign করতে পারা যায়।

"unknown" হলো typescript এর আরেকটি special type, যখন কোনো variable type "unknown" দেওয়া হয় তখন typescript type-checking করে, অর্থাৎ এ variable এ যেকোনো type assign করতে পারা যায় কিন্তু এই variable কে অন্য কোনো type এ assign করার আগে type-checking করতে হয়।

"never" হলো typescript এর আরেকটি special type, যখন কোনো function কখনোই return করে না বা কখনোই শেষ হয় না তখন সেই function এর return type "never" দেওয়া হয়। যেমন কোনো একটি function সবসময় error throw করে বা একটি infinite loop থাকে।
