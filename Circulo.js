class Circulo extends Forma {
  constructor(x, y, cor, raio, opcoes) {
    var corpo = Matter.Bodies.circle(x, y, raio, opcoes);

    super(cor, corpo);

    this.raio = raio;
  }

  desenhar() {
    var pos = this.corpo.position;

    push();
    translate(pos.x, pos.y);
    fill(this.cor);
    circle(0, 0, this.raio * 2);
    pop();
  }
}