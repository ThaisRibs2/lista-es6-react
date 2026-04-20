// ===== LISTA 03 =====

// 21. Carrinho de Compras
class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

class Carrinho {
  constructor() {
    this.produtos = [];
  }

  adicionar(produto) {
    this.produtos.push(produto);
  }

  calcularTotal() {
    return this.produtos.reduce((total, p) => total + p.preco, 0);
  }
}

// 23. Sistema de RPG
class Personagem {
  constructor(nome, vida, ataque) {
    this.nome = nome;
    this.vida = vida;
    this.ataque = ataque;
  }

  atacar(inimigo) {
    console.log(`${this.nome} ataca ${inimigo.nome}!`);
    inimigo.vida -= this.ataque;
  }
}

// 26. Transferência Bancária
class ContaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  transferir(valor, contaDestino) {
    if (this.saldo >= valor) {
      this.saldo -= valor;
      contaDestino.saldo += valor;
      console.log(`Transferência de R$${valor} concluída.`);
    } else {
      console.log("Saldo insuficiente para transferência");
    }
  }
}

// 28. Sistema de Estacionamento
class Estacionamento {
  constructor(vagasTotais) {
    this.vagasTotais = vagasTotais;
    this.carros = [];
  }

  estacionar(carro) {
    if (this.carros.length < this.vagasTotais) {
      this.carros.push(carro);
      return true;
    }
    return false;
  }
}

// 30. Simulador de Elevador
class Elevador {
  constructor(totalAndares, capacidade) {
    this.andarAtual = 0;
    this.totalAndares = totalAndares;
    this.capacidade = capacidade;
    this.pessoas = 0;
  }

  entrar() {
    if (this.pessoas < this.capacidade) {
      this.pessoas++;
    }
  }

  subir() {
    if (this.andarAtual < this.totalAndares) {
      this.andarAtual++;
    }
  }

  descer() {
    if (this.andarAtual > 0) {
      this.andarAtual--;
    }
  }
}

console.log("===== TESTES LISTA 03 =====");

// 🛒 Carrinho
const carrinho = new Carrinho();
carrinho.adicionar(new Produto("Mouse", 50));
carrinho.adicionar(new Produto("Teclado", 100));
console.log("Total carrinho:", carrinho.calcularTotal());

// ⚔️ RPG
const heroi = new Personagem("Herói", 100, 20);
const inimigo = new Personagem("Monstro", 80, 15);
heroi.atacar(inimigo);
console.log("Vida do inimigo:", inimigo.vida);

// 💸 Transferência
const conta1 = new ContaBancaria("Thais", 1000);
const conta2 = new ContaBancaria("João", 500);
conta1.transferir(200, conta2);
console.log("Conta 1:", conta1);
console.log("Conta 2:", conta2);

// 🚗 Estacionamento
const est = new Estacionamento(2);
console.log("Entrou carro 1:", est.estacionar("Carro1"));
console.log("Entrou carro 2:", est.estacionar("Carro2"));
console.log("Entrou carro 3:", est.estacionar("Carro3")); // false

// 🛗 Elevador
const elevador = new Elevador(10, 5);
elevador.entrar();
elevador.subir();
elevador.subir();
console.log("Andar atual:", elevador.andarAtual);
console.log("Pessoas:", elevador.pessoas);

console.log("===== FIM LISTA 03 =====");