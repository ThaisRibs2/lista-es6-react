// ===== LISTA 01 =====

// 1. Classe Livro
class Livro {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
  }
}

// 2. Método de Saudação
class Pessoa {
  constructor(nome) {
    this.nome = nome;
  }

  falar() {
    console.log(`Olá, meu nome é ${this.nome}`);
  }
}

// 3. Calculadora de Retângulo
class Retangulo {
  constructor(largura, altura) {
    this.largura = largura;
    this.altura = altura;
  }

  calcularArea() {
    return this.largura * this.altura;
  }
}

// 4. Carro
class Carro {
  constructor(marca) {
    this.marca = marca;
    this.velocidade = 0;
  }

  acelerar() {
    this.velocidade += 10;
  }
}

// 5. Produto com Desconto
class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }

  aplicarDesconto(porcentagem) {
    this.preco -= this.preco * (porcentagem / 100);
  }
}

// 6. Contador
class Contador {
  constructor() {
    this.valor = 0;
  }

  incrementar() {
    this.valor++;
  }

  decrementar() {
    this.valor--;
  }
}

// 7. Conversor de Temperatura
class Temperatura {
  constructor(celsius) {
    this.celsius = celsius;
  }

  paraFahrenheit() {
    return (this.celsius * 9 / 5) + 32;
  }
}

// 9. Filme
class Filme {
  constructor(titulo, anoLancamento) {
    this.titulo = titulo;
    this.anoLancamento = anoLancamento;
  }

  ehAntigo() {
    return (new Date().getFullYear() - this.anoLancamento) > 10;
  }
}

// 10. Lâmpada
class Lampada {
  constructor() {
    this.ligada = false;
  }

  ligar() {
    this.ligada = true;
  }

  desligar() {
    this.ligada = false;
  }
}

console.log("===== TESTES =====");

// 📚 Livro
const livro = new Livro("Dom Casmurro", "Machado de Assis");
console.log("Livro:", livro);

// 👤 Pessoa
const pessoa = new Pessoa("Thais");
pessoa.falar();

// 🔲 Retângulo
const ret = new Retangulo(5, 10);
console.log("Área:", ret.calcularArea());

// 🚗 Carro
const carro = new Carro("Toyota");
carro.acelerar();
console.log("Velocidade:", carro.velocidade);

// 💰 Produto
const produto = new Produto("Celular", 1000);
produto.aplicarDesconto(10);
console.log("Preço com desconto:", produto.preco);

// 🔢 Contador
const contador = new Contador();
contador.incrementar();
contador.incrementar();
contador.decrementar();
console.log("Contador:", contador.valor);

// 🌡️ Temperatura
const temp = new Temperatura(25);
console.log("Fahrenheit:", temp.paraFahrenheit());

// 🎬 Filme
const filme = new Filme("Vingadores", 2012);
console.log("É antigo?", filme.ehAntigo());

// 💡 Lâmpada
const lamp = new Lampada();
lamp.ligar();
console.log("Ligada:", lamp.ligada);
lamp.desligar();
console.log("Desligada:", lamp.ligada);

console.log("===== FIM =====");