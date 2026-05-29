class Forma {
  constructor(cor, corpo) {
    this.cor = cor;
    this.corpo = corpo;

    Matter.World.add(world, this.corpo);
  }

  mudarCor(novaCor) {
    this.cor = novaCor;
  }
}