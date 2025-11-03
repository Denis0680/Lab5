// --- Завдання 1: Лічильник кроків ---

console.log("--- Завдання 1: Лічильник кроків ---");

function createStepCounter() {
  let steps = 0;

  return {
    step: function() {
      steps++;
    },
    getSteps: function() {
      return steps;
    }
  };
}

const counter = createStepCounter();
console.log("Початкові кроки:", counter.getSteps()); // 0
counter.step();
counter.step();
console.log("Кроки після виклику step() двічі:", counter.getSteps()); // 2

// --- Завдання 2: Банківський рахунок ---

console.log("\n--- Завдання 2: Банківський рахунок ---");

function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit: function(amount) {
      if (amount > 0) {
        balance += amount;
        console.log(`Рахунок поповнено на ${amount}. Поточний баланс: ${balance}`);
      }
    },
    withdraw: function(amount) {
      if (amount > balance) {
        console.log("На рахунку недостатньо коштів.");
      } else if (amount > 0) {
        balance -= amount;
        console.log(`Знято ${amount}. Поточний баланс: ${balance}`);
      }
    },
    getBalance: function() {
      return balance;
    }
  };
}

const account = createBankAccount(100);
console.log("Початковий баланс:", account.getBalance());
account.deposit(50);
account.withdraw(30);
account.withdraw(150); // Спроба зняти більше, ніж є на рахунку
console.log("Кінцевий баланс:", account.getBalance());

// --- Завдання 3: Функція зберігає ім’я користувача ---

console.log("\n--- Завдання 3: Функція зберігає ім’я користувача ---");

function createGreeter(name) {
  return function() {
    console.log(`Привіт, ${name}!`);
  };
}

const greetOlya = createGreeter("Оля");
greetOlya(); // "Привіт, Оля!"

const greetMax = createGreeter("Максим");
greetMax(); // "Привіт, Максим!"

// --- Завдання 4: Затриманий лічильник ---

console.log("\n--- Завдання 4: Затриманий лічильник ---");
console.log("Числа від 1 до 5 з'являться нижче з інтервалом в 1 секунду:");

for (let i = 1; i <= 5; i++) {
  setTimeout(() => {
    console.log(i);
  }, i * 1000);
}