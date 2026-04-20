// ===== LISTA 02 =====

// 11. Herança Animal
class Animal {
  emitirSom() {
    return "Som genérico";
  }
}

class Cachorro extends Animal {
  emitirSom() {
    return "Latido";
  }
}

// 12 e 13. Funcionários e Gerente
class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }
}

class Gerente extends Funcionario {
  constructor(nome, salario, departamento) {
    super(nome, salario);
    this.departamento = departamento;
  }
}

// 14 e 16. Sistema Bancário
class Conta {
  constructor(saldo) {
    this.saldo = saldo;
  }

  depositar(valor) {
    this.saldo += valor;
  }

  sacar(valor) {
    if (valor <= this.saldo) {
      this.saldo -= valor;
    } else {
      console.log("Saldo insuficiente");
    }
  }
}

class ContaPoupanca extends Conta {
  aplicarJuros() {
    this.saldo *= 1.05;
  }
}

// 17. Geometria
class Forma {
  desenhar() {
    return "Desenhando forma...";
  }
}

class Circulo extends Forma {
  desenhar() {
    return "Desenhando um círculo ◯";
  }
}

// 18. Escola
class Usuario {
  constructor(nome) {
    this.nome = nome;
  }
}

class Professor extends Usuario {
  lancarNota() {
    return "Nota lançada no sistema";
  }
}

class Aluno extends Usuario {
  entregarTrabalho() {
    return "Trabalho entregue";
  }
}

console.log("===== TESTES LISTA 02 =====");

// 🐶 Animal / Cachorro
const dog = new Cachorro();
console.log("Som do cachorro:", dog.emitirSom());

// 👔 Funcionário / Gerente
const gerente = new Gerente("Ana", 5000, "TI");
console.log("Gerente:", gerente);

// 🏦 Conta
const conta = new Conta(1000);
conta.sacar(200);
console.log("Saldo após saque:", conta.saldo);

conta.depositar(300);
console.log("Saldo após depósito:", conta.saldo);

// 💰 Conta Poupança
const poupanca = new ContaPoupanca(1000);
poupanca.aplicarJuros();
console.log("Saldo com juros:", poupanca.saldo);

// 🔷 Forma
const forma = new Forma();
console.log(forma.desenhar());

const circulo = new Circulo();
console.log(circulo.desenhar());

// 🎓 Escola
const prof = new Professor("Carlos");
console.log(prof.lancarNota());

const aluno = new Aluno("João");
console.log(aluno.entregarTrabalho());

console.log("===== FIM LISTA 02 =====");