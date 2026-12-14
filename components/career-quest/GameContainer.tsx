"use client";

import { useEffect, useRef, useState } from "react";
import * as Phaser from "phaser";
import { QUEST_SAVE_KEY } from "../../lib/career-quest";
import "./career-quest.css";

type SkillId = "logic" | "programming" | "sql" | "automation";
type Props = { locale: "pt" | "en"; onClose: () => void };
type GameStatus = { message: string; skills: SkillId[]; remaining: SkillId[]; complete: boolean; gameOver: boolean; paused: boolean; checkpoint: string; energy: number; progress: number; objective: string };
type AnimState = "idle" | "walk" | "jump" | "fall" | "land" | "hurt" | "interact" | "celebrate";

const VIEW_WIDTH = 640;
const VIEW_HEIGHT = 360;
const WORLD_WIDTH = VIEW_WIDTH;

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
  exit!: Phaser.GameObjects.Image;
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
  landUntil = 0;
  previousGrounded = true;
  hazardCooldownUntil = 0;
  energy = 3;
  gameOver = false;
  advancedSkillsRevealed = false;
  bugDirection = 1;

  constructor(locale: "pt" | "en", onStatus: (status: GameStatus) => void) { super("World01Scene"); this.locale = locale; this.onStatus = onStatus; }
  emit(message: string, complete = false, gameOver = this.gameOver) { const allSkills: SkillId[] = ["logic", "programming", "sql", "automation"]; const remaining = allSkills.filter((skill) => !this.skills.has(skill)); const objective = complete ? (this.locale === "pt" ? "World 01 concluído" : "World 01 complete") : this.terminalActive ? (this.locale === "pt" ? "Colete as habilidades restantes e alcance a saída" : "Collect the remaining skills and reach the exit") : (this.locale === "pt" ? "Encontre LOGIC e PROGRAMMING para ativar o terminal" : "Find LOGIC and PROGRAMMING to activate the terminal"); if (complete && typeof window !== "undefined") window.localStorage.setItem(QUEST_SAVE_KEY, JSON.stringify({ version: 1, completedWorlds: ["world-01"], skills: [...this.skills] })); this.onStatus({ message, skills: [...this.skills], remaining, complete, gameOver, paused: this.physics.world.isPaused, checkpoint: this.checkpointId, energy: this.energy, progress: Math.round((this.skills.size / allSkills.length) * 100), objective }); }
  preload() {
    this.load.image("campus-full", "/game/career-quest/backgrounds/campus-full.webp");
    this.load.spritesheet("lm-sheet", "/game/career-quest/characters/lm-001-spritesheet.png", { frameWidth: 128, frameHeight: 128 });
    this.load.image("grass-platform", "/game/career-quest/tiles/grass-platform.svg"); this.load.image("logic", "/game/career-quest/collectibles/logic.svg"); this.load.image("programming", "/game/career-quest/items/programming-chip.svg"); this.load.image("sql", "/game/career-quest/collectibles/sql.svg"); this.load.image("automation", "/game/career-quest/collectibles/automation.svg"); this.load.image("checkpoint", "/game/career-quest/objects/checkpoint.svg"); this.load.image("terminal", "/game/career-quest/items/terminal.svg"); this.load.image("bug", "/game/career-quest/items/bug.svg"); this.load.image("exit", "/game/career-quest/objects/exit.svg");
  }
  create() {
    this.createAnimations(); this.cameras.main.setBounds(0, 0, WORLD_WIDTH, VIEW_HEIGHT); this.physics.world.setBounds(0, 0, WORLD_WIDTH, VIEW_HEIGHT);
    this.addCampusSegment("campus-full", 0);
    this.platforms = this.physics.add.staticGroup(); this.addPlatform(320, 316, 640, "grass-platform");
    this.skillItems = this.physics.add.group(); this.addSkill("logic", 120, 270); this.addSkill("programming", 205, 270);
    this.checkpoint = this.add.image(390, 276, "checkpoint").setDisplaySize(16, 38); this.terminal = this.add.image(345, 260, "terminal").setDisplaySize(32, 40);
    this.bug = this.physics.add.image(520, 286, "bug").setDisplaySize(18, 15); this.bug.setImmovable(true); (this.bug.body as Phaser.Physics.Arcade.Body).allowGravity = false; this.bug.setVelocityX(18); this.exit = this.add.image(600, 270, "exit").setDisplaySize(28, 52).setTint(0x53627a);
    this.player = this.physics.add.sprite(72, 273, "lm-sheet", 8).setDisplaySize(64, 64); this.player.setVisible(false).setAlpha(0); this.player.setCollideWorldBounds(true); this.player.setDragX(820); this.player.setMaxVelocity(170, 520); this.player.body!.setSize(30, 54);
    this.playerVisual = this.add.sprite(72, 273, "lm-sheet", 8).setDisplaySize(64, 64).setOrigin(0.5, 0.75).setDepth(2);
    this.cursors = this.input.keyboard!.createCursorKeys(); this.keys = this.input.keyboard!.addKeys("A,D,W,SPACE,E,ESC") as Record<string, Phaser.Input.Keyboard.Key>; this.input.keyboard!.enabled = false; this.game.canvas.tabIndex = 0; this.game.canvas.setAttribute("aria-label", this.locale === "pt" ? "Área de jogo Career Quest. Clique para focar os controles." : "Career Quest game area. Click to focus controls."); this.game.canvas.addEventListener("focus", () => { if (this.input.keyboard) this.input.keyboard.enabled = true; });
    this.physics.add.collider(this.player, this.platforms); this.physics.add.overlap(this.player, this.skillItems, (_player, item) => this.collectSkill(item as Phaser.Physics.Arcade.Image)); this.physics.add.overlap(this.player, this.bug, () => this.respawn("bug")); this.cameras.main.startFollow(this.player, true, 0.08, 0.08); this.cameras.main.setDeadzone(190, 90); this.tweens.add({ targets: this.terminal, alpha: 0.72, duration: 850, yoyo: true, repeat: -1 }); this.tweens.add({ targets: this.checkpoint, scale: 1.06, duration: 900, yoyo: true, repeat: -1 }); this.setAnimation("idle"); this.emit(this.locale === "pt" ? "Chegue à escola: encontre LOGIC e PROGRAMMING para ativar o terminal." : "Reach the school: find LOGIC and PROGRAMMING to activate the terminal.");
  }
  createAnimations() {
    const make = (key: string, frames: number[], frameRate: number, repeat = -1) => this.anims.create({ key, frames: this.anims.generateFrameNumbers("lm-sheet", { frames }), frameRate, repeat });
    make("lm-idle", [8, 8, 9, 9], 5); make("lm-walk", [8, 9, 10, 11, 12, 13, 14, 15], 10); make("lm-jump", [10], 1); make("lm-fall", [10], 1); make("lm-land", [8], 1); make("lm-hurt", [10], 1); make("lm-interact", [32, 33, 34, 35], 8, 0); make("lm-celebrate", [40, 41, 42, 43], 8, 0);
  }
  addCampusSegment(key: string, x: number) { this.add.image(x, 0, key).setOrigin(0, 0).setDisplaySize(VIEW_WIDTH, VIEW_HEIGHT).setDepth(-5); }
  addPlatform(x: number, y: number, width: number, texture: string) { const platform = this.platforms.create(x, y, texture) as Phaser.Physics.Arcade.Image; platform.setDisplaySize(width, texture === "grass-platform" ? 32 : 20).refreshBody(); }
  addSkill(id: SkillId, x: number, y: number) { const item = this.skillItems.create(x, y, id) as Phaser.Physics.Arcade.Image; item.setDisplaySize(16, 16); item.setData("skill", id); (item.body as Phaser.Physics.Arcade.Body).allowGravity = false; this.tweens.add({ targets: item, y: y - 5, duration: 700, yoyo: true, repeat: -1 }); }
  syncVisual() { if (this.playerVisual) this.playerVisual.setPosition(this.player.x, this.player.y - 4).setFlipX(this.player.flipX); }
  setAnimation(state: AnimState) { if (this.currentAnim === state && this.player.anims.isPlaying) return; this.currentAnim = state; this.player.anims.play(`lm-${state}`, true); this.playerVisual?.anims.play(`lm-${state}`, true); }
  collectSkill(item: Phaser.Physics.Arcade.Image) { const id = item.getData("skill") as SkillId; if (this.skills.has(id)) return; this.skills.add(id); item.destroy(); this.emit(this.locale === "pt" ? `Habilidade adquirida: ${id.toUpperCase()}.` : `Skill acquired: ${id.toUpperCase()}.`); }
  revealAdvancedSkills() { if (this.advancedSkillsRevealed) return; this.advancedSkillsRevealed = true; this.addSkill("sql", 438, 270); this.addSkill("automation", 486, 270); }
  activateCheckpoint() { if (this.checkpointActive || this.player.x < 350 || this.player.x > 430) return; this.checkpointActive = true; this.checkpointX = 390; this.checkpointY = 273; this.checkpointId = "lab-entry"; this.checkpoint.setTint(0x9dd39b); this.emit(this.locale === "pt" ? "Checkpoint ativado: entrada do laboratório." : "Checkpoint activated: lab entrance."); }
  respawn(reason: "bug" | "fall") { if (this.controlsLocked || this.gameOver || this.time.now < this.hazardCooldownUntil) return; this.energy -= 1; this.controlsLocked = true; this.hazardCooldownUntil = this.time.now + 850; this.setAnimation("hurt"); this.player.setVelocity(0, 0); this.player.body!.enable = false; this.playerVisual.setAlpha(0.45); const message = reason === "fall" ? (this.locale === "pt" ? "Queda detectada. Retornando ao último checkpoint." : "Fall detected. Returning to the last checkpoint.") : (this.locale === "pt" ? "BUG detectado. Retornando ao checkpoint." : "BUG detected. Returning to checkpoint."); if (this.energy <= 0) { this.gameOver = true; this.physics.world.pause(); this.emit(this.locale === "pt" ? "Energia esgotada. Reinicie o World 01." : "Energy depleted. Restart World 01."); return; } this.emit(message); this.time.delayedCall(300, () => { this.player.setPosition(this.checkpointX, this.checkpointY); this.player.body!.enable = true; this.playerVisual.setAlpha(1); this.controlsLocked = false; this.previousGrounded = true; this.setAnimation("idle"); }); }
  togglePause() { this.physics.world.isPaused = !this.physics.world.isPaused; this.emit(this.physics.world.isPaused ? (this.locale === "pt" ? "Jogo pausado." : "Game paused.") : (this.locale === "pt" ? "Jogo retomado." : "Game resumed.")); }
  update() {
    if (!this.player) return; this.syncVisual(); if (this.bug.x <= 490) this.bugDirection = 1; if (this.bug.x >= 552) this.bugDirection = -1; this.bug.setVelocityX(18 * this.bugDirection).setFlipX(this.bugDirection < 0); if (this.controlsLocked || this.gameOver) return; const body = this.player.body as Phaser.Physics.Arcade.Body; const left = this.cursors.left.isDown || this.keys.A.isDown || this.virtual.left; const right = this.cursors.right.isDown || this.keys.D.isDown || this.virtual.right; const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up) || Phaser.Input.Keyboard.JustDown(this.keys.W) || Phaser.Input.Keyboard.JustDown(this.keys.SPACE) || this.virtual.jump; const interact = Phaser.Input.Keyboard.JustDown(this.keys.E) || this.virtual.interact;
    this.virtual.jump = false; this.virtual.interact = false; if (jumpPressed) this.jumpBufferUntil = this.time.now + 120; if (this.keys.ESC && Phaser.Input.Keyboard.JustDown(this.keys.ESC)) this.togglePause(); if (left) { this.player.setAccelerationX(-720); this.player.setFlipX(true); } else if (right) { this.player.setAccelerationX(720); this.player.setFlipX(false); } else this.player.setAccelerationX(0);
    const wasGrounded = this.previousGrounded; if (body.blocked.down) this.coyoteUntil = this.time.now + 90; if (this.jumpBufferUntil > this.time.now && this.coyoteUntil > this.time.now) { this.player.setVelocityY(-330); this.jumpBufferUntil = 0; this.coyoteUntil = 0; this.setAnimation("jump"); } if (this.player.y > 410) this.respawn("fall"); if (Math.abs(this.player.x - this.checkpoint.x) < 26) this.activateCheckpoint();
    if (interact && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.terminal.x, this.terminal.y) < 54) { if (this.skills.has("logic") && this.skills.has("programming")) { this.terminalActive = true; this.revealAdvancedSkills(); this.terminal.setTint(0x9dd39b); this.emit(this.locale === "pt" ? "Terminal ativado. O ciclo do laboratório liberou novas habilidades." : "Terminal activated. The lab cycle revealed new skills."); } else this.emit(this.locale === "pt" ? "Terminal bloqueado: adquira LOGIC e PROGRAMMING." : "Terminal locked: acquire LOGIC and PROGRAMMING."); }
    if (this.terminalActive && this.skills.size === 4) this.exit.clearTint(); if (this.terminalActive && this.skills.size === 4 && Phaser.Math.Distance.Between(this.player.x, this.player.y, this.exit.x, this.exit.y) < 54) { this.setAnimation("celebrate"); this.emit(this.locale === "pt" ? "World 01 concluído." : "World 01 complete.", true); this.scene.pause(); return; } if (!body.blocked.down) this.setAnimation(body.velocity.y < 0 ? "jump" : "fall"); else if (!wasGrounded) { this.landUntil = this.time.now + 120; this.setAnimation("land"); } else if (this.landUntil > this.time.now) this.setAnimation("land"); else if (Math.abs(body.velocity.x) > 12) this.setAnimation("walk"); else this.setAnimation("idle"); this.previousGrounded = body.blocked.down;
  }
}

export default function GameContainer({ locale, onClose }: Props) {
  const host = useRef<HTMLDivElement>(null); const game = useRef<Phaser.Game | null>(null); const [status, setStatus] = useState<GameStatus>({ message: locale === "pt" ? "Encontre as habilidades para começar." : "Find the skills to begin.", skills: [], remaining: ["logic", "programming", "sql", "automation"], complete: false, gameOver: false, paused: false, checkpoint: "arrival", energy: 3, progress: 0, objective: locale === "pt" ? "Encontre LOGIC e PROGRAMMING para ativar o terminal" : "Find LOGIC and PROGRAMMING to activate the terminal" });
  useEffect(() => { if (!host.current) return; const scene = new World01Scene(locale, setStatus); const hostElement = host.current; const focusCanvas = () => game.current?.canvas?.focus(); hostElement.replaceChildren(); hostElement.addEventListener("pointerdown", focusCanvas); game.current = new Phaser.Game({ type: Phaser.AUTO, width: VIEW_WIDTH, height: VIEW_HEIGHT, parent: hostElement, backgroundColor: "#79b9df", render: { antialias: false, pixelArt: true, roundPixels: true }, physics: { default: "arcade", arcade: { gravity: { x: 0, y: 920 }, debug: false } }, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene }); const pauseHidden = () => { if (document.hidden && scene.scene.isActive() && !scene.physics.world.isPaused) scene.togglePause(); }; const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting && scene.scene.isActive() && !scene.physics.world.isPaused) scene.togglePause(); }, { threshold: 0.15 }); observer.observe(hostElement); document.addEventListener("visibilitychange", pauseHidden); return () => { observer.disconnect(); document.removeEventListener("visibilitychange", pauseHidden); hostElement.removeEventListener("pointerdown", focusCanvas); game.current?.destroy(true); game.current = null; hostElement.replaceChildren(); }; }, [locale]);
  const send = (key: "left" | "right" | "jump" | "interact") => { const scene = game.current?.scene.getScene("World01Scene") as World01Scene | undefined; if (scene) scene.virtual[key] = true; }; const scene = () => game.current?.scene.getScene("World01Scene") as World01Scene | undefined; const restart = () => { scene()?.scene.restart(); }; const labels: Record<SkillId, string> = { logic: "LOG", programming: "CODE", sql: "SQL", automation: "AUTO" };
  return <div className="quest-game-shell"><div className="quest-game-top"><div className="quest-hud-title"><span className="mono">{status.complete ? "WORLD 01 / COMPLETE" : "WORLD 01 / THE BEGINNING"}</span><small>{status.objective}</small></div><span className="quest-game-message" role="status">{status.message}</span><div className="quest-hud-metrics"><span className="quest-hud-energy" aria-label={`${status.energy} ${locale === "pt" ? "vidas restantes" : "energy remaining"}`}>{[0, 1, 2].map((slot) => <i key={slot} className={slot < status.energy ? "is-on" : ""} />)}</span><span className="quest-hud-progress" aria-label={`${status.progress}% ${locale === "pt" ? "de habilidades" : "skills"}`}>{status.progress}%</span></div><div className="quest-hud-skills" aria-label={locale === "pt" ? "Habilidades adquiridas" : "Acquired skills"}>{status.skills.map((skill) => <span key={skill}>{labels[skill]}</span>)}</div><div className="quest-hud-remaining" aria-label={locale === "pt" ? "Habilidades restantes" : "Remaining skills"}>{status.remaining.map((skill) => <span key={skill}>{labels[skill]}</span>)}</div><button type="button" onClick={() => scene()?.togglePause()}>{status.paused ? (locale === "pt" ? "Retomar" : "Resume") : (locale === "pt" ? "Pausar" : "Pause")}</button><button type="button" onClick={onClose}>{locale === "pt" ? "Fechar" : "Close"}</button></div><div className="quest-canvas" ref={host} />{(status.paused || status.gameOver || status.complete) && <div className="quest-state-overlay"><div className="quest-state-card"><span className="eyebrow">{status.complete ? "CHECKPOINT REACHED" : status.gameOver ? "SYSTEM RECOVERY" : "PAUSED"}</span><h3>{status.complete ? (locale === "pt" ? "World 01 concluído" : "World 01 complete") : status.gameOver ? (locale === "pt" ? "Energia esgotada" : "Energy depleted") : (locale === "pt" ? "Jogo pausado" : "Game paused")}</h3><p>{status.complete ? (locale === "pt" ? "A próxima etapa da trajetória está pronta." : "The next stage of the journey is ready.") : status.gameOver ? (locale === "pt" ? "Retorne ao início e tente novamente." : "Return to the beginning and try again.") : status.objective}</p><div><button type="button" onClick={() => scene()?.togglePause()} disabled={status.complete || status.gameOver}>{locale === "pt" ? "Continuar" : "Resume"}</button><button type="button" onClick={restart}>{locale === "pt" ? "Reiniciar" : "Restart"}</button></div></div></div>}<div className="quest-touch-controls"><button type="button" onPointerDown={() => send("left")} aria-label={locale === "pt" ? "Mover para esquerda" : "Move left"}>←</button><button type="button" onPointerDown={() => send("right")} aria-label={locale === "pt" ? "Mover para direita" : "Move right"}>→</button><button type="button" onPointerDown={() => send("jump")} aria-label={locale === "pt" ? "Pular" : "Jump"}>↑</button><button type="button" onPointerDown={() => send("interact")} aria-label={locale === "pt" ? "Interagir" : "Interact"}>E</button></div><p className="quest-controls mono">A/D ou setas · Espaço/W para pular · E para interagir · Esc para pausar</p></div>;
}
