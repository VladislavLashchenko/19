
// ======= Book та User =======

class User {
  constructor({ id, firstName, lastName, address }) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.address = address;
  }
  toString() {
    return `User(${this.id}): ${this.firstName} ${this.lastName}, ${this.address}`;
  }
}

class Book {
  constructor({ id, author, title, year, pages, shelfNumber = null, userId = null }) {
    this.id = id;
    this.author = author;
    this.title = title;
    this.year = year;
    this.pages = pages;
    this.shelfNumber = shelfNumber;
    this.userId = userId;
    if (this.shelfNumber !== null && this.userId !== null) {
      throw new Error('Неправильний стан книги: одночасно вказано і shelfNumber, і userId.');
    }
  }
  isVacant() {
    return this.shelfNumber !== null && this.userId === null;
  }
  getRent(userId) {
    if (!this.isVacant()) {
      throw new Error(`Книгу id=${this.id} неможливо видати — вона не на полиці.`);
    }
    this.shelfNumber = null;
    this.userId = userId;
    return this;
  }
  returnToShelf(shelfNumber) {
    if (this.isVacant()) {
      throw new Error('Книга вже на полиці.');
    }
    if (!Number.isInteger(shelfNumber)) {
      throw new Error('shelfNumber має бути цілим числом.');
    }
    this.shelfNumber = shelfNumber;
    this.userId = null;
    return this;
  }
  toString() {
    if (this.isVacant()) {
      return `Book(${this.id}): "${this.title}" — на полиці #${this.shelfNumber}`;
    } else if (this.userId !== null) {
      return `Book(${this.id}): "${this.title}" — видана користувачу ${this.userId}`;
    } else {
      return `Book(${this.id}): "${this.title}" — стан невідомий`;
    }
  }
}

// ======= Library для перевірки роботи =======

class Library {
  constructor() {
    this.books = [];
    this.users = [];
  }
  addBook(book) {
    this.books.push(book);
  }
  addUser(user) {
    this.users.push(user);
  }
  rentBook(bookId, userId) {
    const book = this.books.find(b => b.id === bookId);
    if (!book) throw new Error('Книга не знайдена');
    book.getRent(userId);
  }
  returnBook(bookId, shelfNumber) {
    const book = this.books.find(b => b.id === bookId);
    if (!book) throw new Error('Книга не знайдена');
    book.returnToShelf(shelfNumber);
  }
  listBooks() {
    this.books.forEach(b => console.log(b.toString()));
  }
}

// ======= Animal, Tiger, Wolf =======

class Animal {
  constructor(name = 'Unnamed') {
    if (new.target === Animal) {
      throw new Error('Animal — абстрактний клас. Створюйте екземпляри класів-нащадків.');
    }
    this.name = name;
  }
  hunting() {
    console.log('Зараз дожену здобич');
  }
  growl() {
    console.log('грррррр');
  }
}

class Tiger extends Animal {
  hunting() {
    console.log(`${this.name} (тигр): тигр з'їсть тебе!`);
  }
  growl() {
    console.log(`${this.name} (тигр): РРР-р-р!`);
  }
  huntingShowParent() {
    super.hunting();
    console.log(`${this.name} (тигр): але я зроблю це по-своєму!`);
  }
}

class Wolf extends Animal {
  hunting() {
    console.log(`${this.name} (вовк): вовча зграя переслідує здобич`);
  }
  growl() {
    console.log(`${this.name} (вовк): ауууу... гррр`);
  }
}

// ======= Тести / Перевірка =======

const lib = new Library();

const u1 = new User({ id: 1, firstName: 'Іван', lastName: 'Петренко', address: 'вул. Шевченка, 1' });
const u2 = new User({ id: 2, firstName: 'Олена', lastName: 'Коваль', address: 'пр. Свободи, 10' });

lib.addUser(u1);
lib.addUser(u2);

const b1 = new Book({ id: 101, author: 'Іван Франко', title: 'Збірка', year: 1900, pages: 250, shelfNumber: 5 });
const b2 = new Book({ id: 102, author: 'Леся Українка', title: 'Поезії', year: 1898, pages: 120, shelfNumber: 2 });

lib.addBook(b1);
lib.addBook(b2);

console.log('--- Початковий стан ---');
lib.listBooks();

console.log('\nВидаємо книгу 101 користувачу 1');
lib.rentBook(101, 1);
lib.listBooks();

console.log('\nПовертаємо книгу 101 на полицю #8');
lib.returnBook(101, 8);
lib.listBooks();

console.log('\n--- Тварини ---');
const animals = [new Tiger('Шерхан'), new Tiger('Каган'), new Wolf('Білий'), new Wolf('Сірко')];
animals.forEach(a => {
  a.hunting();
  a.growl();
});
console.log('\n--- Виклик super ---');
animals[0].huntingShowParent();
