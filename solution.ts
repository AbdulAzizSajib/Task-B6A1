type ValueType = number | string | boolean;
const formatValue = (value: ValueType): ValueType => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }
  return value;
};

type InputType = string | Array<any>;
const getLength = (input: InputType): number => {
  if (typeof input === "string") {
    return input.length;
  } else if (Array.isArray(input)) {
    return input.length;
  }
  return 0;
};

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

interface product {
  title: string;
  rating: number;
}

const filterByRating = (products: product[]): product[] => {
  return products.filter(
    (product) => product?.rating >= 4.0 && product?.rating <= 5.0
  );
};

interface user {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

const filterActiveUsers = (users: user[]): user[] => {
  return users.filter((user) => user?.isActive === true);
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (myBook: Book) => {
  const Available = myBook.isAvailable === true ? "Yes" : "No";
  console.log(
    `Title: ${myBook.title}, Author: ${myBook.author}, Published: ${myBook.publishedYear}, Available: ${Available}`
  );
};

const getUniqueValues = (array1: number[], array2: number[]): number[] => {
  const uniqueValues: number[] = [];
  const combined: number[] = [];

  for (let i = 0; i < array1.length; i++) {
    combined[combined.length] = array1[i];
  }
  for (let i = 0; i < array2.length; i++) {
    combined[combined.length] = array2[i];
  }

  for (let i = 0; i < combined.length; i++) {
    let exists = false;
    for (let j = 0; j < uniqueValues.length; j++) {
      if (combined[i] === uniqueValues[j]) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      uniqueValues[uniqueValues.length] = combined[i];
    }
  }

  return uniqueValues;
};

interface productItem {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

const calculateTotalPrice = (products: productItem[]): number => {
  let totalPrice: number = 0;

  totalPrice = products.reduce((accumulator, product) => {
    const discount = product.discount ? product.discount : 0;
    const discountedPrice = product.price - (product.price * discount) / 100;
    return accumulator + discountedPrice * product.quantity;
  }, 0);

  return totalPrice;
};
