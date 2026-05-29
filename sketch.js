var Engine = Matter.Engine;
var World = Matter.World;
var Bodies = Matter.Bodies;

var engine;
var world;

var chao;
var paredeEsquerda;
var paredeDireita;

var bolaLeve;
var bolaPesada;
var bolaElastica;
var bolaSemQuicar;

var quadrado;
var blocoEstatico;

function setup() {
  createCanvas(800, 400);

  engine = Engine.create();
  world = engine.world;

  // CHÃO ESTÁTICO
  chao = new Retangulo(400, 380, "green", 800, 40, {
    isStatic: true
  });

  paredeEsquerda = new Retangulo(0, 200, "gray", 20, 400, {
    isStatic: true
  });

  paredeDireita = new Retangulo(800, 200, "gray", 20, 400, {
    isStatic: true
  });

  // BOLA LEVE
  bolaLeve = new Circulo(150, 50, "blue", 30, {
    density: 0.001,
    restitution: 0.8,
    friction: 0.01
  });

  // BOLA PESADA
  bolaPesada = new Circulo(250, 50, "purple", 30, {
    density: 0.02,
    restitution: 0.3,
    friction: 0.05
  });

  // BOLA MUITO ELÁSTICA
  bolaElastica = new Circulo(350, 50, "orange", 30, {
    density: 0.005,
    restitution: 1,
    friction: 0
  });

  // BOLA QUE QUASE NÃO QUICA
  bolaSemQuicar = new Circulo(450, 50, "red", 30, {
    density: 0.005,
    restitution: 0.1,
    friction: 0.8
  });

  // QUADRADO COM FÍSICA
  quadrado = new Quadrado(550, 50, "black", 60, {
    density: 0.01,
    restitution: 0.5,
    friction: 0.3
  });

  // BLOCO PARADO NO AR
  blocoEstatico = new Retangulo(650, 230, "brown", 120, 30, {
    isStatic: true
  });
}

function draw() {
  background(220);

  Engine.update(engine);

  bolaLeve.desenhar();
  bolaPesada.desenhar();
  bolaElastica.desenhar();
  bolaSemQuicar.desenhar();

  quadrado.desenhar();
  blocoEstatico.desenhar();

  chao.desenhar();
  paredeEsquerda.desenhar();
  paredeDireita.desenhar();

  fill("black");
  textSize(16);
  text("Azul: leve e quica", 30, 30);
  text("Roxa: pesada", 30, 55);
  text("Laranja: muito elástica", 30, 80);
  text("Vermelha: quase não quica", 30, 105);
}