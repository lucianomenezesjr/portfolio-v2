"use client";

import { useEffect, useRef, useState } from "react";
import * as Phaser from "phaser";
import { QUEST_SAVE_KEY } from "../../lib/career-quest";

type SkillId = "logic" | "programming" | "sql" | "automation";
type Props = { locale: "pt" | "en"; onClose: () => void };
type GameStatus = { message: string; skills: SkillId[]; complete: boolean; paused: boolean; checkpoint: string };
type AnimState = "idle" | "walk" | "jump" | "fall" | "hurt" | "interact" | "celebrate";

const WORLD_WIDTH = 1920;
const VIEW_WIDTH = 640;
const VIEW_HEIGHT = 360;

class World01Scene extends Phaser.Scene {
  player!: Phaser.Physics.Arcade.Sprite;
  playerVisual!: Phaser.GameObjects.Sprite;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  platforms!: Phaser.Physics.Arcade.StaticGroup;
  skillItems!: Phaser.Physics.Arcade.Group;
  checkpoint!: Phaser.GameObjects.Image;
  terminal!: Phaser.GameObjects.Image;
  bug!: Phaser.Physics.Arcade.Image;
  exit!: Phaser.GameObjects.Rectangle;
  locale: "pt" | "en";
  onStatus: (status: GameStatus) => void;
  virtual = { left: false, right: false, jump: false, interact: false };
  skills = new Set<SkillId>();
  checkpointX = 96;
  checkpointY = 252;
  checkpointId = "arrival";
  checkpointActive = false;
  terminalActive = false;
  controlsLocked = false;
  currentAnim: AnimState = "idle";
  coyoteUntil = 0;
  jumpBufferUntil = 0;

  constructor(locale: "pt" | "en", onStatus: (status: GameStatus) => void) { super("World01Scene"); this.locale = locale; this.onStatus = onStatus; }
  emit(message: string, complete = false) { if (complete && typeof window !== "undefined") window.localStorage.setItem(QUEST_SAVE_KEY, JSON.stringify({ version: 1, completedWorlds: ["world-01"], skills: [...this.skills] })); this.onStatus({ message, skills: [...this.skills], complete, paused: this.physics.world.isPaused, checkpoint: this.checkpointId }); }
  preload() {
    this.load.image("campus-arrival", "/game/career-quest/backgrounds/campus-arrival.webp"); this.load.image("campus-programming", "/game/career-quest/backgrounds/campus-programming.webp"); this.load.image("campus-automation", "/game/career-quest/backgrounds/campus-automation.webp");
    this.load.spritesheet("lm-sheet", "/game/career-quest/characters/lm-001-spritesheet.png", { frameWidth: 128, frameHeight: 128 });
    this.load.image("grass-platform", "/game/career-quest/tiles/grass-platform.svg"); this.load.image("metal-platform", "/game/career-quest/tiles/metal-platform.svg"); this.load.image("logic", "/game/career-quest/collectibles/logic.svg"); this.load.image("programming", "/game/career-quest/items/programming-chip.svg"); this.load.image("sql", "/game/career-quest/collectibles/sql.svg"); this.load.image("automation", "/game/career-quest/collectibles/automation.svg"); this.load.image("checkpoint", "/game/career-quest/objects/checkpoint.svg"); this.load.image("terminal", "/game/career-quest/items/terminal.svg"); this.load.image("bug", "/game/career-quest/items/bug.svg");
  }
  create() {
    this.createAnimations(); this.cameras.main.setBounds(0, 0, WORLD_WIDTH, VIEW_HEIGHT); this.physics.world.setBounds(0, 0, WORLD_WIDTH, VIEW_HEIGHT);
    this.addCampusSegment("campus-arrival", 0); this.addCampusSegment("campus-programming", 640); this.addCampusSegment("campus-automation", 1280);
    this.platforms = this.physics.add.staticGroup(); this.addPlatform(390, 300, 780, "grass-platform"); this.addPlatform(1040, 300, 400, "grass-platform"); this.addPlatform(1615, 300, 610, "grass-platform"); this.addPlatform(960, 244, 112, "metal-platform"); this.addPlatform(1435, 238, 112, "metal-platform"); this.addPlatform(1695, 228, 120, "metal-platform");
    this.skillItems = this.physics.add.group(); this.addSkill("logic", 325, 254); this.addSkill("programming", 505, 254); this.addSkill("sql", 965, 198); this.addSkill("automation", 1390, 254);
    this.checkpoint = this.add.image(1200, 260, "checkpoint").setDisplaySize(16, 38); this.terminal = this.add.image(1090, 246, "terminal").setDisplaySize(32, 40);
    this.bug = this.physics.add.image(1490, 270, "bug").setDisplaySize(18, 15); this.bug.setImmovable(true); (this.bug.body as Phaser.Physics.Arcade.Body).allowGravity = false; this.exit = this.add.rectangle(1830, 244, 28, 72, 0x203b5a).setStrokeStyle(2, 0x7292ff);
    this.player = this.physics.add.sprite(96, 252, "lm-sheet", 0).setDisplaySize(64, 64); this.player.setVisible(false); this.player.setCollideWorldBounds(true); this.player.setDragX(820); this.player.setMaxVelocity(170, 520); this.player.body!.setSize(30, 54);
    this.playerVisual = this.add.sprite(96, 234, "lm-sheet", 0).setDisplaySize(64, 64).setOrigin(0.5, 0.75).setDepth(2);
    this.cursors = this.input.keyboard!.createCursorKeys(); this.keys = this.input.keyboard!.addKeys("A,D,W,SPACE,E,ESC") as Record<string, Phaser.Input.Keyboard.Key>; this.input.keyboard!.enabled = false; this.game.canvas.tabIndex = 0; this.game.canvas.setAttribute("aria-label", this.locale === "pt" ? "Área de jogo Career Quest. Clique para focar os controles." : "Career Quest game area. Click to focus controls."); this.game.canvas.addEventListener("focus", () => { if (this.input.keyboard) this.input.keyboard.enabled = true; });
    this.physics.add.collider(this.player, this.platforms); this.physics.add.overlap(this.player, this.skillItems, (_player, item) => this.collectSkill(item as Phaser.Physics.Arcade.Image)); this.physics.add.overlap(this.player, this.bug, () => this.respawn("bug")); this.cameras.main.startFollow(this.player, true, 0.08, 0.08); this.cameras.main.setDeadzone(190, 90); this.setAnimation("idle"); this.emit(this.locale === "pt" ? "Chegue à escola, encontre as quatro habilidades e ative o terminal." : "Reach the school, find the four skills and activate the terminal.");
  }
  createAnimations() {
    const make = (key: string, frames: number[], frameRate: number, repeat = -1) => this.anims.create({ key, frames: this.anims.generateFrameNumbers("lm-sheet", { frames }), frameRate, repeat });
    make("lm-idle", [0, 1, 2, 3], 6); make("lm-walk", [8, 9, 10, 11, 12, 13, 14, 15], 10); make("lm-jump", [16, 17, 18, 19, 20, 21], 10, 0); make("lm-fall", [22], 1); make("lm-hurt", [24, 25], 8, 0); make("lm-interact", [32, 33, 34, 35], 8, 0); make("lm-celebrate", [40, 41, 42, 43], 8, 0);
  }
  addCampusSegment(key: string, x: number) { this.add.image(x, 0, key).setOrigin(0, 0).setDisplaySize(VIEW_WIDTH, VIEW_HEIGHT).setDepth(-5); }
  addPlatform(x: number, y: number, width: number, texture: string) { const platform = this.platforms.create(x, y, texture) as Phaser.Physics.Arcade.Image; platform.setDisplaySize(width, texture === "grass-platform" ? 32 : 20).refreshBody(); }
  addSkill(id: SkillId, x: number, y: number) { const item = this.skillItems.create(x, y, id) as Phaser.Physics.Arcade.Image; item.setDisplaySize(16, 16); item.setData("skill", id); (item.body as Phaser.Physics.Arcade.Body).allowGravity = false; this.tweens.add({ targets: item, y: y - 5, duration: 700, yoyo: true, repeat: -1 }); }
  syncVisual() { if (this.playerVisual) this.playerVisual.setPosition(this.player.x, this.player.y).setFlipX(this.player.flipX); }
  setAnimation(state: AnimState) { if (this.currentAnim === state && this.player.anims.isPlaying) return; this.currentAnim = state; this.player.anims.play(`lm-${state}`, true); this.playerVisual?.anims.play(`lm-${state}`, true); }
  collectSkill(item: Phaser.Physics.Arcade.Image) { const id = item.getData("skill") as SkillId; if (this.skills.has(id)) return; this.skills.add(id); item.destroy(); this.emit(this.locale === "pt" ? `Habilidade adquirida: ${id.toUpperCase()}.` : `Skill acquired: ${id.toUpperCase()}.`); }
  activateCheckpoint() { if (this.checkpointActive || this.player.x < 1160 || this.player.x > 1240) return; this.checkpointActive = true; this.checkpointX = 1200; this.checkpointY = 252; this.checkpointId = "lab-entry"; this.checkpoint.setTint(0x9dd39b); this.emit(this.locale === "pt" ? "Checkpoint ativado: entrada do laboratório." : "Checkpoint activated: lab entrance."); }
  respawn(reason: "bug" | "fall") { if (this.controlsLocked) return; this.controlsLocked = true; this.setAnimation("hurt"); this.player.setAlpha(0.45); this.player.setVelocity(0, 0); this.emit(reason === "fall" ? (this.locale === "pt" ? "Queda detectada. Retornando ao último checkpoint." : "Fall detected. Returning to the last checkpoint.") : (this.locale === "pt" ? "BUG detectado. Retornando ao checkpoint." : "BUG detected. Returning to checkpoint.")); this.time.delayedCall(420, () => { this.player.setPosition(this.checkpointX, this.checkpointY); this.player.setAlpha(1); this.controlsLocked = false; this.setAnimation("idle"); }); }
  togglePause() { this.physics.world.isPaused = !this.physics.world.isPaused; this.emit(this.physics.world.isPaused ? (this.locale === "pt" ? "Jogo pausado." : "Game paused.") : (this.locale === "pt" ? "Jogo retomado." : "Game resumed.")); }
  update() {
    if (!this.player) return; this.syncVisual(); if (this.controlsLocked) return; const body = this.player.body as Phaser.Physics.Arcade.Body; const left = this.cursors.left.isDown || this.keys.A.isDown || this.virtual.left; const right = this.cursors.right.isDown || this.keys.D.isDown || this.virtual.right; const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.keys.W) || Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || this.virtual.jump; const interact = Phaser.Input.Keyboard.JustDown(this.keys.E) || this.virtual.interact;
    this.virtual.jump = false; this.virtual.interact = false; if (jumpPressed) this.jumpBufferUntil = this.time.now + 120; if (this.keys.ESC && Phaser.Input.Keyboard.JustDown(this.keys.ESC)) this.togglePause(); if (left) { this.player.setAccelerationX(-720); this.player.setFlipX(true); } else if (right) { this.player.setAccelerationX(720); this.player.setFlipX(false); } else this.player.setAccelerationX(0);
    if (body.blocked.down) this.coyoteUntil = this.time.now + 90; if (this.jumpBufferUntil > this.time.now && this.coyoteUntil > this.time.now) { this.player.setVelocityY(-330); this.jumpBufferUntil = 0; this.coyoteUntil = 0; } if (this.player.y > 410) this.respawn("fall"); if (Math.abs(this.player.x - this.checkpoint.x) < 26) this.activateCheckpoint();
    if (interact && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.terminal.x, this.terminal.y) < 54) { if (this.skills.has("programming")) { this.terminalActive = true; this.terminal.setTint(0x9dd39b); this.emit(this.locale === "pt" ? "Terminal ativado. A saída está aberta." : "Terminal activated. The exit is open."); } else this.emit(this.locale === "pt" ? "Saída bloqueada: adquira PROGRAMMING." : "Exit locked: acquire PROGRAMMING."); }
    if (this.terminalActive && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.exit.x, this.exit.y) < 54) { this.setAnimation("celebrate"); this.emit(this.locale === "pt" ? "World 01 concluído." : "World 01 complete.", true); this.scene.pause(); return; } if (!body.blocked.down) this.setAnimation(body.velocity.y < 0 ? "jump" : "fall"); else if (Math.abs(body.velocity.x) > 12) this.setAnimation("walk"); else this.setAnimation("idle");
  }
}

export default function GameContainer({ locale, onClose }: Props) {
  const host = useRef<HTMLDivElement>(null); const game = useRef<Phaser.Game | null>(null); const [status, setStatus] = useState<GameStatus>({ message: locale === "pt" ? "Encontre as habilidades para começar." : "Find the skills to begin.", skills: [], complete: false, paused: false, checkpoint: "arrival" });
  useEffect(() => { if (!host.current) return; const scene = new World01Scene(locale, setStatus); const hostElement = host.current; const focusCanvas = () => game.current?.canvas?.focus(); hostElement.addEventListener("pointerdown", focusCanvas); game.current = new Phaser.Game({ type: Phaser.AUTO, width: VIEW_WIDTH, height: VIEW_HEIGHT, parent: hostElement, backgroundColor: "#79b9df", render: { antialias: false, pixelArt: true, roundPixels: true }, physics: { default: "arcade", arcade: { gravity: { x: 0, y: 920 }, debug: false } }, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene }); const pauseHidden = () => { if (document.hidden && scene.scene.isActive() && !scene.physics.world.isPaused) scene.togglePause(); }; const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting && scene.scene.isActive() && !scene.physics.world.isPaused) scene.togglePause(); }, { threshold: 0.15 }); observer.observe(hostElement); document.addEventListener("visibilitychange", pauseHidden); return () => { observer.disconnect(); document.removeEventListener("visibilitychange", pauseHidden); hostElement.removeEventListener("pointerdown", focusCanvas); game.current?.destroy(true); game.current = null; }; }, [locale]);
  const send = (key: "left" | "right" | "jump" | "interact") => { const scene = game.current?.scene.getScene("World01Scene") as World01Scene | undefined; if (scene) scene.virtual[key] = true; }; const labels: Record<SkillId, string> = { logic: "LOG", programming: "CODE", sql: "SQL", automation: "AUTO" };
  return <div className="quest-game-shell"><div className="quest-game-top"><span className="mono">{status.complete ? "WORLD 01 / COMPLETE" : "WORLD 01 / THE BEGINNING"}</span><span className="quest-game-message" role="status">{status.message}</span><div className="quest-hud-skills" aria-label={locale === "pt" ? "Habilidades adquiridas" : "Acquired skills"}>{status.skills.map((skill) => <span key={skill}>{labels[skill]}</span>)}</div><button type="button" onClick={() => { const scene = game.current?.scene.getScene("World01Scene") as World01Scene | undefined; scene?.togglePause(); }}>{status.paused ? (locale === "pt" ? "Retomar" : "Resume") : (locale === "pt" ? "Pausar" : "Pause")}</button><button type="button" onClick={onClose}>{locale === "pt" ? "Fechar" : "Close"}</button></div><div className="quest-canvas" ref={host} /><div className="quest-touch-controls"><button type="button" onPointerDown={() => send("left")} aria-label={locale === "pt" ? "Mover para esquerda" : "Move left"}>←</button><button type="button" onPointerDown={() => send("right")} aria-label={locale === "pt" ? "Mover para direita" : "Move right"}>→</button><button type="button" onPointerDown={() => send("jump")} aria-label={locale === "pt" ? "Pular" : "Jump"}>↑</button><button type="button" onPointerDown={() => send("interact")} aria-label={locale === "pt" ? "Interagir" : "Interact"}>E</button></div><p className="quest-controls mono">A/D ou setas · Espaço/W para pular · E para interagir · Esc para pausar</p></div>;
}
