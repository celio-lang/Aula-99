// --- ZONA DE VARIÁVEIS GLOBAIS ---
// Aqui estamos apenas "reservando os nomes".
// Ainda não existem as bolas, apenas as etiquetas vazias.
let bolav; // Variável para a bola vermelha
let bolaa; // Variável para a bola azul

// --- SETUP: Roda uma vez só no começo ---
function setup() {
  // Cria a área de desenho (600px de largura, 400px de altura)
  // Explicação: É a folha de papel onde vamos desenhar.
  createCanvas(600, 400);
  
  // --- O NASCIMENTO DOS OBJETOS (Instanciação) ---
  // O 'new' é o comando mágico que pega o molde (Classe) e cria um objeto real.
  // Estamos passando (Altura Y, Velocidade, Cor) para cada uma.
  
  // bolav ganha vida: altura 100, lenta (3), cor vermelha
  bolav = new Bola(100, 3, 'red'); 
  
  // bolaa ganha vida: altura 300, rápida (5), cor azul
  bolaa = new Bola(300, 8, 'blue');
}

// --- DRAW: Roda em loop (60 vezes por segundo) ---
function draw() {
  // Pinta o fundo de cinza claro.
  // IMPORTANTE: Se tirar isso, vira um pincel (rastro), pois não apaga o quadro anterior.
  background(220); 
  
  // -- Comandos para a Bola Vermelha --
  // O ponto (.) significa: "Ei bolav, execute a SUA ação de mover".
  bolav.mover();
  bolav.quicar();
  bolav.exibir();
  
  // -- Comandos para a Bola Azul --
  // Note que chamamos os mesmos métodos, mas eles obedecem aos dados da bola azul.
  bolaa.mover();
  bolaa.quicar();
  bolaa.exibir();
}

// --- O MOLDE (A CLASSE) ---
// Tudo aqui é abstrato. É a receita do bolo, não o bolo em si.
class Bola {
  
  // O CONSTRUTOR: É o primeiro método a rodar quando usamos o 'new'.
  // Ele recebe os ingredientes (parâmetros) para montar o objeto.
  constructor(yInicial, velocidade, corDefine) {
    
    // --- A EXPLICAÇÃO DO 'THIS' ---
    // 'this' significa 'EU' ou 'MEU'.
    // É o que garante que a bola azul não mexa na posição da bola vermelha.
    
    this.x = 0;               // "O MEU x começa em 0" (Canto esquerdo)
    this.y = yInicial;        // "O MEU y é igual ao que me passaram lá no setup"
    this.velocidadeX = velocidade; // "A MINHA velocidade é..."
    this.cor = corDefine;     // "A MINHA cor é..."
    this.diametro = 50;       // "O MEU tamanho é 50" (Fixo para todas)
  }

  // AÇÃO: Mover
  mover() {
    // Atualiza a posição X somando a velocidade.
    // "O novo valor do MEU x é: o que eu já tinha + a minha velocidade"
    this.x = this.x + this.velocidadeX;
  }

  // AÇÃO: Quicar (Regras e Limites)
  quicar() {
    // width é uma variável do p5.js que sabe a largura da tela (600).
    // || significa "OU".
    
    // TRADUÇÃO: "Se o MEU x passou da largura (direita) OU o MEU x é menor que 0 (esquerda)..."
    if (this.x > width || this.x < 0) {
      
      // Inverte a direção.
      // Matemática: 3 * -1 vira -3 (vai pra esquerda).
      //            -3 * -1 vira  3 (vai pra direita).
      this.velocidadeX = this.velocidadeX * -1; 
    }
  }

  // AÇÃO: Se desenhar na tela
  exibir() {
    fill(this.cor);  // "Pegue o balde de tinta com a MINHA cor"
    noStroke();      // "Não desenhe borda preta"
    
    // Desenha o círculo usando AS MINHAS coordenadas e tamanho.
    circle(this.x, this.y, this.diametro);
  }
}