const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: "#0b0c10",
  parent: "game",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 200 },
      debug: false
    }
  },
  scene: {
    preload,
    create,
    update
  }
};

let player;

const game = new Phaser.Game(config);

function preload() {
  // โหลดภาพพื้นหลังและตัวละคร
  this.load.image("sky", "https://labs.phaser.io/assets/skies/space3.png");
  this.load.image("star", "https://labs.phaser.io/assets/demoscene/star2.png");
}

function create() {
  // ใส่พื้นหลัง
  this.add.image(400, 300, "sky");

  // ใส่ตัวละคร (ดาว)
  player = this.physics.add.image(400, 100, "star");
  player.setCollideWorldBounds(true);
}

function update() {
  // หมุนตัวละคร
  player.rotation += 0.05;
}
