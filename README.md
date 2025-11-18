Q1. What are some differences between interfaces and types in TypeScript?

answer: typescript এর টাইপ সংজ্ঞায়িত করার জন্য আমরা "interface" এবং "type" ব্যবহার করি। interface সাধারণত object structure আর type সাধারণত primitive, object, union টাইপে এ ব্যাবহার করা হয়, এছাড়াও interface extend করা যায় অর্থাৎ অনেক গুলো interface কে একত্রিত করা যায়। অন্যদিকে type কে সরাসরি extend করা যায় না এইখানে intersection এবং union অপারেটর দিয়ে একত্রিত করা যায়

Interface এর উদাহরণ

interface Person {
name: string;
age: number;
}

const person: Person = {
name: "sajib",
age: 25
};

Type এর উদাহরণ

type Person = {
name: string;
age: number;
};

const person: Person = {
name: "sajib",
age: 25
};
