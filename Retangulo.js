class Retangulo extends Forma {
  constructor(x, y, cor, largura, altura, opcoes) {
    var corpo = Matter.Bodies.rectangle(x, y, largura, altura, opcoes);

    super(cor, corpo);

    this.largura = largura;
    this.altura = altura;
  }

  desenhar() {
    var pos = this.corpo.position;
    var angulo = this.corpo.angle;

    push();
    translate(pos.x, pos.y);
    rotate(angulo);
    rectMode(CENTER);
    fill(this.cor);
    rect(0, 0, this.largura, this.altura);
    pop();
  }
}