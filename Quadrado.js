class Quadrado extends Forma {
  constructor(x, y, cor, tamanho, opcoes) {
    var corpo = Matter.Bodies.rectangle(x, y, tamanho, tamanho, opcoes);

    super(cor, corpo);

    this.tamanho = tamanho;
  }

  desenhar() {
    var pos = this.corpo.position;
    var angulo = this.corpo.angle;

    push();
    translate(pos.x, pos.y);
    rotate(angulo);
    rectMode(CENTER);
    fill(this.cor);
    rect(0, 0, this.tamanho, this.tamanho);
    pop();
  }
}