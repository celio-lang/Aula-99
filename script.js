let bolaHorizontal;
let bolaVertical;

function setup() {
  createCanvas(600, 400);

  // --- MUDANÇA 1: O CONSTRUTOR AGORA PEDE MAIS DETALHES ---
  // A ordem agora é: (X Inicial, Y Inicial, Vel X, Vel Y, Cor)
  
  // Bola Vermelha: Começa na esquerda (0), meio da altura (200)
  // Anda 5 no X (direitsaa), 0 no Y (nem sobe nem desce) - Teste error
  bolaHorizontal = new Bola(0, 200, 5, 0, 'red'); 
  console.error();
  
  
  // Bola Azul: Começa no meio da tela (300), LÁ EMBAIXO (400)
  // Anda 0 no X, e -5 no Y (O negativo faz SUBIR!)
  bolaVertical = new Bola(300, 400, 0, -5, 'blue');
}

function draw() {
  background(220); 

  bolaHorizontal.mover();
  bolaHorizontal.quicar();
  bolaHorizontal.exibir();

  bolaVertical.mover();
  bolaVertical.quicar();
  bolaVertical.exibir();
}

// --- CLASSE ATUALIZADA PARA 2D ---
class Bola {

  // Agora recebemos velocidades separadas para X e Y
  constructor(xComeco, yComeco, velX, velY, corDefine) {
    this.x = xComeco;      
    this.y = yComeco;       
    this.vx = velX; // Velocidade Horizontal
    this.vy = velY; // Velocidade Vertical (!!! NOVA)
    this.cor = corDefine;
    this.diametro = 50;
  }

  mover() {
    // Atualiza as duas posições
    this.x = this.x + this.vx;
    this.y = this.y + this.vy; // (!!! AGORA MEXEMOS NA ALTURA TAMBÉM)
  }

  quicar() {
    // 1. Quicar nas paredes laterais (Esquerda/Direita)
    if (this.x > width || this.x < 0) {
      this.vx = this.vx * -1;
    }

    // 2. Quicar no teto ou no chão (!!! NOVA LÓGICA)
    // height é a altura total (chão), 0 é o teto.
    if (this.y > height || this.y < 0) {
      this.vy = this.vy * -1;
    }
  }

  exibir() {
    fill(this.cor);
    noStroke();
    circle(this.x, this.y, this.diametro);
  }
}