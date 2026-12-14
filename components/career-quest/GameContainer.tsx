"use client";

import { useEffect, useRef, useState } from "react";
import * as Phaser from "phaser";
import { QUEST_SAVE_KEY } from "../../lib/career-quest";

type Props = { locale: "pt" | "en"; onClose: () => void };
type GameStatus = { message: string; skill: boolean; complete: boolean; paused: boolean };

class World01Scene extends Phaser.Scene {
  player!: Phaser.Physics.Arcade.Sprite;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  skill!: Phaser.Physics.Arcade.Image;
  terminal!: Phaser.GameObjects.Rectangle;
  exit!: Phaser.GameObjects.Rectangle;
  bug!: Phaser.Physics.Arcade.Image;
  platforms!: Phaser.Physics.Arcade.StaticGroup;
  hasSkill = false;
  terminalActive = false;
  checkpointX = 120;
  virtual = { left: false, right: false, jump: false, interact: false };
  locale: "pt" | "en";
  onStatus: (status: GameStatus) => void;
  constructor(locale: "pt" | "en", onStatus: (status: GameStatus) => void) { super("World01Scene"); this.locale = locale; this.onStatus = onStatus; }
  emit(message: string, complete = false) { if (complete && typeof window !== "undefined") window.localStorage.setItem("lm-career-quest-v1", JSON.stringify({ version: 1, completedWorlds: ["world-01"], skills: ["programming"] })); const status = { message, skill: this.hasSkill, complete, paused: this.physics.world.isPaused } satisfies GameStatus; this.onStatus(status); this.events?.emit("quest:update", status); }
  preload() { this.load.image("lm-player", "/game/career-quest/characters/lm-001-player.png"); }
  create() {
    const w = 2500; const h = 540;
    this.cameras.main.setBounds(0, 0, w, h); this.physics.world.setBounds(0, 0, w, h);
    this.add.rectangle(w / 2, h / 2, w, h, 0x101b2c).setScrollFactor(0);
    for (let x = 0; x < w; x += 180) { this.add.rectangle(x + 90, 130 + (x % 3) * 24, 80, 220 - (x % 4) * 18, 0x172742).setOrigin(.5, 1); this.add.rectangle(x + 90, 130 + (x % 3) * 24, 2, 220 - (x % 4) * 18, 0x2c4b78).setOrigin(.5, 1); }
    this.add.rectangle(w / 2, 500, w, 80, 0x101722);
    this.platforms = this.physics.add.staticGroup();
    const addPlatform = (x: number, y: number, width: number, height = 24, color = 0x355ce5) => { const platform = this.platforms.create(x, y, undefined) as Phaser.Physics.Arcade.Image; platform.setDisplaySize(width, height).setVisible(true).setTint(color).refreshBody(); this.add.rectangle(x, y - height / 2, width, 2, 0x7292ff); };
    addPlatform(250, 470, 430, 60, 0x203354); addPlatform(760, 420, 240, 24, 0x304d69); addPlatform(1120, 470, 360, 60, 0x203354); addPlatform(1510, 375, 220, 24, 0x304d69); addPlatform(1810, 470, 520, 60, 0x203354); addPlatform(2260, 360, 220, 24, 0x304d69);
    this.add.text(90, 90, this.locale === "pt" ? "WORLD 01 / THE BEGINNING" : "WORLD 01 / THE BEGINNING", { fontFamily: "monospace", fontSize: "18px", color: "#7292ff" });
    this.add.text(90, 120, this.locale === "pt" ? "LABORATÓRIO · FUNDAMENTOS · PRIMEIRO SISTEMA" : "LABORATORY · FOUNDATIONS · FIRST SYSTEM", { fontFamily: "monospace", fontSize: "11px", color: "#a1acc0" });
    this.add.text(420, 388, "01 / LOGIC", { fontFamily: "monospace", fontSize: "12px", color: "#cfe2d1" });
    this.add.text(1710, 438, "02 / TERMINAL", { fontFamily: "monospace", fontSize: "12px", color: "#cfe2d1" });
    this.skill = this.physics.add.image(520, 355, "lm-player").setDisplaySize(30, 30).setAlpha(0); this.skill.setData("skill", true); this.skill.setImmovable(true); (this.skill.body as Phaser.Physics.Arcade.Body).setAllowGravity(false); this.add.rectangle(520, 355, 22, 22, 0x7292ff).setStrokeStyle(2, 0xe3e7ef); this.add.text(485, 318, "PROGRAMMING", { fontFamily: "monospace", fontSize: "9px", color: "#7292ff" });
    this.terminal = this.add.rectangle(1780, 420, 52, 66, 0x203c62).setStrokeStyle(2, 0x7292ff); this.add.rectangle(1764, 390, 84, 7, 0x7292ff); this.add.text(1735, 345, "TERMINAL", { fontFamily: "monospace", fontSize: "10px", color: "#7292ff" });
    this.exit = this.add.rectangle(2280, 280, 62, 130, 0x1e3656).setStrokeStyle(2, 0x7292ff); this.add.text(2248, 220, this.locale === "pt" ? "SAÍDA" : "EXIT", { fontFamily: "monospace", fontSize: "11px", color: "#7292ff" });
    this.bug = this.physics.add.image(1270, 420, "lm-player").setDisplaySize(28, 22).setAlpha(0); this.bug.setImmovable(true); (this.bug.body as Phaser.Physics.Arcade.Body).setAllowGravity(false); this.add.rectangle(1256, 405, 28, 22, 0xc07b84); this.add.text(1238, 378, "BUG", { fontFamily: "monospace", fontSize: "10px", color: "#c07b84" });
    this.player = this.physics.add.sprite(120, 390, "lm-player").setDisplaySize(72, 72); this.player.setCollideWorldBounds(true); this.player.setDragX(900); this.player.setMaxVelocity(240, 680); this.player.body!.setSize(34, 60).setOffset(63, 85);
    this.cursors = this.input.keyboard!.createCursorKeys(); this.keys = this.input.keyboard!.addKeys("A,D,W,SPACE,E,SHIFT,ESC") as Record<string, Phaser.Input.Keyboard.Key>;
    this.physics.add.collider(this.player, this.platforms); this.physics.add.overlap(this.player, this.skill, () => this.collectSkill()); this.physics.add.overlap(this.player, this.bug, () => this.hitBug());
    this.cameras.main.startFollow(this.player, true, .08, .08); this.cameras.main.setDeadzone(260, 120); this.emit(this.locale === "pt" ? "Encontre PROGRAMMING e ative o terminal." : "Find PROGRAMMING and activate the terminal.");
    this.events.on("pause-request", () => this.togglePause());
  }
  collectSkill() { if (this.hasSkill) return; this.hasSkill = true; this.skill.destroy(); this.emit(this.locale === "pt" ? "Habilidade adquirida: PROGRAMMING." : "Skill acquired: PROGRAMMING."); }
  hitBug() { this.player.setPosition(this.checkpointX, 370); this.player.setVelocity(0, 0); this.emit(this.locale === "pt" ? "BUG neutralizado. Retornando ao checkpoint." : "BUG hit. Returning to checkpoint."); }
  togglePause() { this.physics.world.isPaused = !this.physics.world.isPaused; this.emit(this.physics.world.isPaused ? (this.locale === "pt" ? "Jogo pausado." : "Game paused.") : (this.locale === "pt" ? "Jogo retomado." : "Game resumed.")); }
  update() {
    const left = this.cursors.left.isDown || this.keys.A.isDown || this.virtual.left; const right = this.cursors.right.isDown || this.keys.D.isDown || this.virtual.right; const jump = Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.keys.W) || Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || this.virtual.jump; const interact = Phaser.Input.Keyboard.JustDown(this.keys.E) || this.virtual.interact;
    this.virtual.jump = false; this.virtual.interact = false;
    if (this.keys.ESC && Phaser.Input.Keyboard.JustDown(this.keys.ESC)) this.togglePause();
    if (left) { this.player.setAccelerationX(-720); this.player.setFlipX(true); } else if (right) { this.player.setAccelerationX(720); this.player.setFlipX(false); } else this.player.setAccelerationX(0);
    if (jump && (this.player.body as Phaser.Physics.Arcade.Body).blocked.down) this.player.setVelocityY(-430);
    if (interact && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.terminal.x, this.terminal.y) < 100) { if (this.hasSkill) { this.terminalActive = true; this.terminal.setFillStyle(0x355ce5); this.emit(this.locale === "pt" ? "Terminal ativado. A saída está aberta." : "Terminal activated. The exit is open."); } else this.emit(this.locale === "pt" ? "Saída bloqueada: adquira PROGRAMMING." : "Exit locked: acquire PROGRAMMING."); }
    if (this.terminalActive && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.exit.x, this.exit.y) < 100) { this.emit(this.locale === "pt" ? "World 01 concluído." : "World 01 complete.", true); this.scene.pause(); }
  }
}

export default function GameContainer({ locale, onClose }: Props) {
  const host = useRef<HTMLDivElement>(null); const game = useRef<Phaser.Game | null>(null); const [status, setStatus] = useState<GameStatus>({ message: locale === "pt" ? "Carregando World 01..." : "Loading World 01...", skill: false, complete: false, paused: false });
  useEffect(() => { if (!host.current) return; const scene = new World01Scene(locale, setStatus); game.current = new Phaser.Game({ type: Phaser.AUTO, width: 960, height: 540, parent: host.current, backgroundColor: "#101b2c", physics: { default: "arcade", arcade: { gravity: { x: 0, y: 980 }, debug: false } }, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene }); return () => { game.current?.destroy(true); game.current = null; }; }, [locale]);
  const send = (key: "left" | "right" | "jump" | "interact") => { const scene = game.current?.scene.getScene("World01Scene") as World01Scene | undefined; if (scene) scene.virtual[key] = true; };
  return <div className="quest-game-shell"><div className="quest-game-top"><span className="mono">{status.complete ? "WORLD 01 / COMPLETE" : "WORLD 01 / THE BEGINNING"}</span><span className="quest-game-message" role="status">{status.message}</span><button type="button" onClick={() => { const scene = game.current?.scene.getScene("World01Scene") as World01Scene | undefined; scene?.togglePause(); }}>{status.paused ? (locale === "pt" ? "Retomar" : "Resume") : (locale === "pt" ? "Pausar" : "Pause")}</button><button type="button" onClick={onClose}>{locale === "pt" ? "Fechar" : "Close"}</button></div><div className="quest-canvas" ref={host} /><div className="quest-touch-controls"><button type="button" onPointerDown={() => send("left")} aria-label={locale === "pt" ? "Mover para esquerda" : "Move left"}>←</button><button type="button" onPointerDown={() => send("right")} aria-label={locale === "pt" ? "Mover para direita" : "Move right"}>→</button><button type="button" onPointerDown={() => send("jump")} aria-label={locale === "pt" ? "Pular" : "Jump"}>↑</button><button type="button" onPointerDown={() => send("interact")} aria-label={locale === "pt" ? "Interagir" : "Interact"}>E</button></div><p className="quest-controls mono">A/D ou setas · Espaço/W para pular · E para interagir · Esc para pausar</p></div>;
}
