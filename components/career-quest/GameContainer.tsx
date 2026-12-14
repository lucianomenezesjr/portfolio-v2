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
  terminal!: Phaser.GameObjects.Image;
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
  preload() { this.load.image("lm-player", "/game/career-quest/characters/lm-001-player.png"); this.load.image("world01-bg", "/game/career-quest/world-01-style-frame.webp"); this.load.image("grass-platform", "/game/career-quest/tiles/grass-platform.svg"); this.load.image("metal-platform", "/game/career-quest/tiles/metal-platform.svg"); this.load.image("programming-chip", "/game/career-quest/items/programming-chip.svg"); this.load.image("bug", "/game/career-quest/items/bug.svg"); this.load.image("terminal", "/game/career-quest/items/terminal.svg"); }
  create() {
    const w = 2500; const h = 540;
    this.cameras.main.setBounds(0, 0, w, h); this.physics.world.setBounds(0, 0, w, h);
    this.add.image(w / 2, h / 2, "world01-bg").setDisplaySize(w, h);
    this.add.rectangle(w / 2, 500, w, 80, 0x101722, .22);
    this.platforms = this.physics.add.staticGroup();
    const addPlatform = (x: number, y: number, width: number, texture = "grass-platform") => { const platform = this.platforms.create(x, y, texture) as Phaser.Physics.Arcade.Image; platform.setDisplaySize(width, texture === "grass-platform" ? 60 : 24).setVisible(true).refreshBody(); };
    addPlatform(250, 470, 430); addPlatform(760, 420, 240, "metal-platform"); addPlatform(1120, 470, 360); addPlatform(1510, 375, 220, "metal-platform"); addPlatform(1810, 470, 520); addPlatform(2260, 360, 220, "metal-platform");
    this.add.text(90, 90, this.locale === "pt" ? "WORLD 01 / THE BEGINNING" : "WORLD 01 / THE BEGINNING", { fontFamily: "monospace", fontSize: "18px", color: "#7292ff" });
    this.add.text(90, 120, this.locale === "pt" ? "LABORATÓRIO · FUNDAMENTOS · PRIMEIRO SISTEMA" : "LABORATORY · FOUNDATIONS · FIRST SYSTEM", { fontFamily: "monospace", fontSize: "11px", color: "#a1acc0" });
    this.add.text(420, 388, "01 / LOGIC", { fontFamily: "monospace", fontSize: "12px", color: "#cfe2d1" });
    this.add.text(1710, 438, "02 / TERMINAL", { fontFamily: "monospace", fontSize: "12px", color: "#cfe2d1" });
    this.skill = this.physics.add.image(520, 355, "programming-chip").setDisplaySize(34, 34); this.skill.setData("skill", true); this.skill.setImmovable(true); (this.skill.body as Phaser.Physics.Arcade.Body).setAllowGravity(false); this.tweens.add({ targets: this.skill, y: 345, duration: 900, yoyo: true, repeat: -1 }); this.add.text(470, 318, "PROGRAMMING", { fontFamily: "monospace", fontSize: "9px", color: "#d8e7ff" });
    this.terminal = this.add.image(1780, 390, "terminal").setDisplaySize(64, 80); this.add.text(1740, 330, "TERMINAL", { fontFamily: "monospace", fontSize: "10px", color: "#d8e7ff" });
    this.exit = this.add.rectangle(2280, 280, 62, 130, 0x1e3656).setStrokeStyle(2, 0x7292ff); this.add.text(2248, 220, this.locale === "pt" ? "SAÍDA" : "EXIT", { fontFamily: "monospace", fontSize: "11px", color: "#d8e7ff" });
    this.bug = this.physics.add.image(1270, 420, "bug").setDisplaySize(38, 32); this.bug.setImmovable(true); (this.bug.body as Phaser.Physics.Arcade.Body).setAllowGravity(false); this.add.text(1240, 378, "BUG", { fontFamily: "monospace", fontSize: "10px", color: "#f2b5b5" });
    this.player = this.physics.add.sprite(120, 390, "lm-player").setDisplaySize(72, 72); this.player.setCollideWorldBounds(true); this.player.setDragX(900); this.player.setMaxVelocity(240, 680); this.player.body!.setSize(34, 60).setOffset(63, 85);
    this.cursors = this.input.keyboard!.createCursorKeys(); this.keys = this.input.keyboard!.addKeys("A,D,W,SPACE,E,SHIFT,ESC") as Record<string, Phaser.Input.Keyboard.Key>; this.input.keyboard!.enabled = false; this.game.canvas.tabIndex = 0; this.game.canvas.setAttribute("aria-label", this.locale === "pt" ? "Área de jogo Career Quest. Clique para focar os controles." : "Career Quest game area. Click to focus controls."); this.game.canvas.addEventListener("focus", () => { if (this.input.keyboard) this.input.keyboard.enabled = true; });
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
    if (interact && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.terminal.x, this.terminal.y) < 100) { if (this.hasSkill) { this.terminalActive = true; this.terminal.setTint(0x7292ff); this.emit(this.locale === "pt" ? "Terminal ativado. A saída está aberta." : "Terminal activated. The exit is open."); } else this.emit(this.locale === "pt" ? "Saída bloqueada: adquira PROGRAMMING." : "Exit locked: acquire PROGRAMMING."); }
    if (this.terminalActive && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.exit.x, this.exit.y) < 100) { this.emit(this.locale === "pt" ? "World 01 concluído." : "World 01 complete.", true); this.scene.pause(); }
  }
}

export default function GameContainer({ locale, onClose }: Props) {
  const host = useRef<HTMLDivElement>(null); const game = useRef<Phaser.Game | null>(null); const [status, setStatus] = useState<GameStatus>({ message: locale === "pt" ? "Carregando World 01..." : "Loading World 01...", skill: false, complete: false, paused: false });
  useEffect(() => { if (!host.current) return; const scene = new World01Scene(locale, setStatus); const hostElement = host.current; const focusCanvas = () => game.current?.canvas?.focus(); hostElement.addEventListener("pointerdown", focusCanvas); game.current = new Phaser.Game({ type: Phaser.AUTO, width: 960, height: 540, parent: hostElement, backgroundColor: "#101b2c", physics: { default: "arcade", arcade: { gravity: { x: 0, y: 980 }, debug: false } }, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene }); const pauseHidden = () => { if (document.hidden && scene.scene.isActive() && !scene.physics.world.isPaused) scene.togglePause(); }; const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting && scene.scene.isActive() && !scene.physics.world.isPaused) scene.togglePause(); }, { threshold: .15 }); observer.observe(hostElement); document.addEventListener("visibilitychange", pauseHidden); return () => { observer.disconnect(); document.removeEventListener("visibilitychange", pauseHidden); hostElement.removeEventListener("pointerdown", focusCanvas); game.current?.destroy(true); game.current = null; }; }, [locale]);
  const send = (key: "left" | "right" | "jump" | "interact") => { const scene = game.current?.scene.getScene("World01Scene") as World01Scene | undefined; if (scene) scene.virtual[key] = true; };
  return <div className="quest-game-shell"><div className="quest-game-top"><span className="mono">{status.complete ? "WORLD 01 / COMPLETE" : "WORLD 01 / THE BEGINNING"}</span><span className="quest-game-message" role="status">{status.message}</span><button type="button" onClick={() => { const scene = game.current?.scene.getScene("World01Scene") as World01Scene | undefined; scene?.togglePause(); }}>{status.paused ? (locale === "pt" ? "Retomar" : "Resume") : (locale === "pt" ? "Pausar" : "Pause")}</button><button type="button" onClick={onClose}>{locale === "pt" ? "Fechar" : "Close"}</button></div><div className="quest-canvas" ref={host} /><div className="quest-touch-controls"><button type="button" onPointerDown={() => send("left")} aria-label={locale === "pt" ? "Mover para esquerda" : "Move left"}>←</button><button type="button" onPointerDown={() => send("right")} aria-label={locale === "pt" ? "Mover para direita" : "Move right"}>→</button><button type="button" onPointerDown={() => send("jump")} aria-label={locale === "pt" ? "Pular" : "Jump"}>↑</button><button type="button" onPointerDown={() => send("interact")} aria-label={locale === "pt" ? "Interagir" : "Interact"}>E</button></div><p className="quest-controls mono">A/D ou setas · Espaço/W para pular · E para interagir · Esc para pausar</p></div>;
}
