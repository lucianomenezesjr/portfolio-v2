"use client";

import { useEffect, useRef, useState } from "react";
import * as Phaser from "phaser";
import { QUEST_SAVE_KEY } from "../../lib/career-quest";
import "./career-quest.css";

type SkillId = "logic" | "programming" | "sql" | "automation";
type AreaId = "entry" | "development" | "automation" | "final";
type ChallengeId = "sql" | "automation" | "integrator";
type Props = { locale: "pt" | "en"; onClose: () => void };
type GameStatus = {
  message: string;
  skills: SkillId[];
  remaining: SkillId[];
  available: SkillId[];
  complete: boolean;
  gameOver: boolean;
  paused: boolean;
  checkpoint: string;
  energy: number;
  progress: number;
  objective: string;
  area: AreaId;
  challenge: ChallengeId | null;
  challengeStep: number;
};
type AnimState =
  | "idle"
  | "walk"
  | "jump"
  | "fall"
  | "land"
  | "hurt"
  | "interact"
  | "celebrate";

const VIEW_WIDTH = 640;
const VIEW_HEIGHT = 360;
const ALL_SKILLS: SkillId[] = ["logic", "programming", "sql", "automation"];
const CHALLENGE_OPTIONS = {
  sql: ["ACTIVE", "ARCHIVED", "PENDING"],
  automation: ["sensor", "motor", "actuator", "logic"],
  integrator: ["logic", "code", "sql", "auto"],
};

class World01Scene extends Phaser.Scene {
  player!: Phaser.Physics.Arcade.Sprite;
  playerVisual!: Phaser.GameObjects.Sprite;
  background!: Phaser.GameObjects.Image;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  keys!: Record<string, Phaser.Input.Keyboard.Key>;
  platforms!: Phaser.Physics.Arcade.StaticGroup;
  skillItems!: Phaser.Physics.Arcade.Group;
  movingPlatform?: Phaser.Physics.Arcade.Image;
  areaObjects: Phaser.GameObjects.GameObject[] = [];
  checkpoint?: Phaser.GameObjects.Image;
  terminal?: Phaser.GameObjects.Image;
  door?: Phaser.GameObjects.Image;
  bug?: Phaser.Physics.Arcade.Image;
  locale: "pt" | "en";
  onStatus: (status: GameStatus) => void;
  virtual = { left: false, right: false, jump: false, interact: false };
  skills = new Set<SkillId>();
  area: AreaId = "entry";
  checkpointX = 72;
  checkpointY = 273;
  checkpointId = "school-entry";
  terminalActive = false;
  databaseMechanismActive = false;
  automationActive = false;
  integratorReady = false;
  challenge: ChallengeId | null = null;
  challengeStep = 0;
  controlsLocked = false;
  currentAnim: AnimState = "idle";
  coyoteUntil = 0;
  jumpBufferUntil = 0;
  landUntil = 0;
  previousGrounded = true;
  hazardCooldownUntil = 0;
  energy = 3;
  gameOver = false;
  bugDirection = 1;
  constructor(locale: "pt" | "en", onStatus: (status: GameStatus) => void) {
    super("World01Scene");
    this.locale = locale;
    this.onStatus = onStatus;
  }
  t(pt: string, en: string) {
    return this.locale === "pt" ? pt : en;
  }
  save(completed = false) {
    if (typeof window !== "undefined")
      window.localStorage.setItem(
        QUEST_SAVE_KEY,
        JSON.stringify({
          version: 2,
          completedWorlds: completed ? ["world-01"] : [],
          skills: [...this.skills],
          area: this.area,
          checkpoint: this.checkpointId,
        }),
      );
  }
  objective() {
    if (this.challenge === "sql")
      return this.t(
        "Selecione registros ACTIVE para recuperar os dados.",
        "Select ACTIVE records to recover the data.",
      );
    if (this.challenge === "automation")
      return this.t(
        `Restaure o ciclo: etapa ${this.challengeStep + 1} de 4.`,
        `Restore the cycle: step ${this.challengeStep + 1} of 4.`,
      );
    if (this.challenge === "integrator")
      return this.t(
        `Integre as habilidades: etapa ${this.challengeStep + 1} de 4.`,
        `Integrate the skills: step ${this.challengeStep + 1} of 4.`,
      );
    if (this.area === "entry")
      return this.t(
        "Colete LOGIC e CODE; depois aproxime-se do terminal e pressione E.",
        "Collect LOGIC and CODE; then approach the terminal and press E.",
      );
    if (this.area === "development")
      return this.t(
        this.skills.has("sql")
          ? "SQL concluído. Vá até a porta à direita e pressione E."
          : "Aproxime-se do terminal SQL e pressione E para abrir o desafio.",
        this.skills.has("sql")
          ? "Take the recovered data to the automation door."
          : "Approach the SQL terminal and press E to open the challenge.",
      );
    if (this.area === "automation")
      return this.t(
        this.skills.has("automation")
          ? "AUTO concluído. Vá até a porta à direita e pressione E."
          : "Aproxime-se do painel AUTO e pressione E para restaurar o ciclo.",
        this.skills.has("automation")
          ? "Take the restored system to the final area."
          : "Restore sensor, motor, actuator and logic.",
      );
    return this.t(
      this.integratorReady
        ? "Alcance a saída do World 01."
        : "Aproxime-se do controlador e pressione E para integrar as quatro habilidades.",
      this.integratorReady
        ? "Reach the World 01 exit."
        : "Combine LOGIC, CODE, SQL and AUTO in the controller.",
    );
  }
  emit(message: string, complete = false) {
    const available: SkillId[] =
      this.area === "entry"
        ? ["logic", "programming"]
        : this.area === "development"
          ? ["sql"]
          : this.area === "automation"
            ? ["automation"]
            : ALL_SKILLS;
    const remaining = ALL_SKILLS.filter((skill) => !this.skills.has(skill));
    if (complete) this.save(true);
    this.onStatus({
      message,
      skills: [...this.skills],
      remaining,
      available,
      complete,
      gameOver: this.gameOver,
      paused: this.physics.world.isPaused,
      checkpoint: this.checkpointId,
      energy: this.energy,
      progress: complete
        ? 100
        : Math.round((this.skills.size / ALL_SKILLS.length) * 100),
      objective: this.objective(),
      area: this.area,
      challenge: this.challenge,
      challengeStep: this.challengeStep,
    });
  }
  preload() {
    this.load.image(
      "campus-full",
      "/game/career-quest/backgrounds/campus-full.webp",
    );
    this.load.image(
      "lab-development",
      "/game/career-quest/backgrounds/lab-development.svg",
    );
    this.load.image(
      "lab-automation",
      "/game/career-quest/backgrounds/lab-automation.svg",
    );
    this.load.image(
      "lab-final",
      "/game/career-quest/backgrounds/lab-final.svg",
    );
    this.load.spritesheet(
      "lm-sheet",
      "/game/career-quest/characters/lm-001-spritesheet.png",
      { frameWidth: 128, frameHeight: 128 },
    );
    this.load.image(
      "grass-platform",
      "/game/career-quest/tiles/grass-platform.svg",
    );
    this.load.image(
      "metal-platform",
      "/game/career-quest/tiles/metal-platform.svg",
    );
    this.load.image("logic", "/game/career-quest/collectibles/logic.svg");
    this.load.image(
      "programming",
      "/game/career-quest/items/programming-chip.svg",
    );
    this.load.image("sql", "/game/career-quest/collectibles/sql.svg");
    this.load.image(
      "automation",
      "/game/career-quest/collectibles/automation.svg",
    );
    this.load.image("checkpoint", "/game/career-quest/objects/checkpoint.svg");
    this.load.image("terminal", "/game/career-quest/items/terminal.svg");
    this.load.image("bug", "/game/career-quest/items/bug.svg");
    this.load.image("exit", "/game/career-quest/objects/exit.svg");
  }
  create() {
    this.createAnimations();
    this.cameras.main.setBounds(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
    this.physics.world.setBounds(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
    this.background = this.add
      .image(0, 0, "campus-full")
      .setOrigin(0, 0)
      .setDisplaySize(VIEW_WIDTH, VIEW_HEIGHT)
      .setDepth(-5);
    this.platforms = this.physics.add.staticGroup();
    this.skillItems = this.physics.add.group();
    this.player = this.physics.add
      .sprite(72, 273, "lm-sheet", 8)
      .setVisible(false)
      .setAlpha(0)
      .setCollideWorldBounds(true)
      .setDragX(820)
      .setMaxVelocity(170, 520);
    this.player.body!.setSize(30, 54);
    this.playerVisual = this.add
      .sprite(72, 273, "lm-sheet", 8)
      .setDisplaySize(64, 64)
      .setOrigin(0.5, 0.75)
      .setDepth(2);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys("A,D,W,SPACE,E,ESC") as Record<
      string,
      Phaser.Input.Keyboard.Key
    >;
    this.input.keyboard!.enabled = false;
    this.game.canvas.tabIndex = 0;
    this.game.canvas.setAttribute(
      "aria-label",
      this.t(
        "Área de jogo Career Quest. Clique para focar os controles.",
        "Career Quest game area. Click to focus controls.",
      ),
    );
    this.game.canvas.addEventListener("focus", () => {
      if (this.input.keyboard) this.input.keyboard.enabled = true;
    });
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.overlap(this.player, this.skillItems, (_player, item) =>
      this.collectSkill(item as Phaser.Physics.Arcade.Image),
    );
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setDeadzone(190, 90);
    this.buildArea("entry");
    this.setAnimation("idle");
    this.emit(
      this.t(
        "Aprenda os controles e encontre LOGIC e CODE.",
        "Learn the controls and find LOGIC and CODE.",
      ),
    );
  }
  createAnimations() {
    const make = (
      key: string,
      frames: number[],
      frameRate: number,
      repeat = -1,
    ) =>
      this.anims.create({
        key,
        frames: this.anims.generateFrameNumbers("lm-sheet", { frames }),
        frameRate,
        repeat,
      });
    make("lm-idle", [8, 8, 9, 9], 5);
    make("lm-walk", [8, 9, 10, 11, 12, 13, 14, 15], 10);
    make("lm-jump", [10], 1);
    make("lm-fall", [10], 1);
    make("lm-land", [8], 1);
    make("lm-hurt", [10], 1);
    make("lm-interact", [32, 33, 34, 35], 8, 0);
    make("lm-celebrate", [40, 41, 42, 43], 8, 0);
  }
  addPlatform(x: number, y: number, width: number, texture = "grass-platform") {
    const platform = this.platforms.create(
      x,
      y,
      texture,
    ) as Phaser.Physics.Arcade.Image;
    platform
      .setDisplaySize(width, texture === "grass-platform" ? 32 : 18)
      .refreshBody();
  }
  addSkill(id: SkillId, x: number, y: number) {
    if (this.skills.has(id)) return;
    const item = this.skillItems.create(
      x,
      y,
      id,
    ) as Phaser.Physics.Arcade.Image;
    item.setDisplaySize(18, 18).setData("skill", id);
    (item.body as Phaser.Physics.Arcade.Body).allowGravity = false;
    this.tweens.add({
      targets: item,
      y: y - 5,
      duration: 700,
      yoyo: true,
      repeat: -1,
    });
  }
  addObject<T extends Phaser.GameObjects.GameObject>(object: T) {
    this.areaObjects.push(object);
    return object;
  }
  addHint(x: number, y: number, label: string) {
    return this.addObject(
      this.add
        .text(x, y, label, {
          color: "#d8e7ff",
          backgroundColor: "#101827",
          fontFamily: "monospace",
          fontSize: "9px",
          padding: { x: 4, y: 3 },
        })
        .setOrigin(0.5, 1)
        .setDepth(4),
    );
  }
  buildArea(area: AreaId) {
    this.area = area;
    this.bug = undefined;
    this.areaObjects.forEach((object) => object.destroy());
    this.areaObjects = [];
    this.skillItems.clear(true, true);
    this.platforms.clear(true, true);
    if (this.movingPlatform) {
      this.movingPlatform.destroy();
      this.movingPlatform = undefined;
    }
    const texture =
      area === "entry"
        ? "campus-full"
        : area === "development"
          ? "lab-development"
          : area === "automation"
            ? "lab-automation"
            : "lab-final";
    this.background.setTexture(texture);
    this.addPlatform(
      320,
      316,
      640,
      area === "entry" ? "grass-platform" : "metal-platform",
    );
    if (area === "entry") {
      this.addSkill("logic", 120, 270);
      this.addSkill("programming", 205, 270);
      this.checkpoint = this.addObject(
        this.add.image(390, 276, "checkpoint").setDisplaySize(16, 38),
      );
      this.terminal = this.addObject(
        this.add.image(345, 260, "terminal").setDisplaySize(32, 40),
      );
      this.addHint(345, 231, "E  TERMINAL");
      this.bug = this.addObject(
        this.physics.add.image(520, 286, "bug").setDisplaySize(18, 15),
      );
      this.bug.setImmovable(true);
      (this.bug.body as Phaser.Physics.Arcade.Body).allowGravity = false;
      this.physics.add.overlap(this.player, this.bug, () =>
        this.respawn("bug"),
      );
      this.door = this.addObject(
        this.add
          .image(600, 270, "exit")
          .setDisplaySize(28, 52)
          .setTint(0x53627a),
      );
      this.tweens.add({
        targets: this.terminal,
        alpha: 0.72,
        duration: 850,
        yoyo: true,
        repeat: -1,
      });
    }
    if (area === "development") {
      this.addSkill("sql", 260, 270);
      this.terminal = this.addObject(
        this.add
          .image(190, 260, "terminal")
          .setDisplaySize(32, 40)
          .setTint(0x7292ff),
      );
      this.addHint(190, 231, this.skills.has("sql") ? "SQL OK / GO RIGHT" : "E  SQL / QUERY");
      this.door = this.addObject(
        this.add
          .image(600, 270, "exit")
          .setDisplaySize(28, 52)
          .setTint(this.skills.has("sql") ? 0x9dd39b : 0x53627a),
      );
      this.addHint(558, 231, this.skills.has("sql") ? "E  ENTER AUTO" : "LOCKED");
      this.checkpoint = this.addObject(
        this.add
          .image(78, 276, "checkpoint")
          .setDisplaySize(16, 38)
          .setTint(0x9dd39b),
      );
      this.addPlatform(430, 270, 100, "metal-platform");
    }
    if (area === "automation") {
      this.addSkill("automation", 300, 270);
      this.terminal = this.addObject(
        this.add
          .image(150, 260, "terminal")
          .setDisplaySize(32, 40)
          .setTint(0x7292ff),
      );
      this.addHint(150, 231, this.skills.has("automation") ? "AUTO OK / GO RIGHT" : "E  CONTROL LOOP");
      this.door = this.addObject(
        this.add
          .image(600, 270, "exit")
          .setDisplaySize(28, 52)
          .setTint(this.skills.has("automation") ? 0x9dd39b : 0x53627a),
      );
      this.addHint(558, 231, this.skills.has("automation") ? "E  ENTER FINAL" : "LOCKED");
      this.checkpoint = this.addObject(
        this.add
          .image(78, 276, "checkpoint")
          .setDisplaySize(16, 38)
          .setTint(0x9dd39b),
      );
      this.movingPlatform = this.physics.add
        .image(430, 265, "metal-platform")
        .setDisplaySize(92, 18)
        .setImmovable(true);
      (this.movingPlatform.body as Phaser.Physics.Arcade.Body).allowGravity = false;
      this.physics.add.collider(this.player, this.movingPlatform);
      this.tweens.add({
        targets: this.movingPlatform,
        x: 520,
        duration: 1800,
        yoyo: true,
        repeat: -1,
      });
    }
    if (area === "final") {
      this.terminal = this.addObject(
        this.add
          .image(180, 260, "terminal")
          .setDisplaySize(32, 40)
          .setTint(this.integratorReady ? 0x9dd39b : 0x7292ff),
      );
      this.addHint(180, 231, "E  INTEGRATE");
      this.door = this.addObject(
        this.add
          .image(590, 270, "exit")
          .setDisplaySize(28, 52)
          .setTint(this.integratorReady ? 0x9dd39b : 0x53627a),
      );
      this.addHint(548, 231, this.integratorReady ? "E  EXIT" : "LOCKED");
      this.checkpoint = this.addObject(
        this.add
          .image(78, 276, "checkpoint")
          .setDisplaySize(16, 38)
          .setTint(0x9dd39b),
      );
      this.addPlatform(360, 270, 96, "metal-platform");
    }
    this.checkpointX = area === "entry" ? 72 : 78;
    this.checkpointY = 273;
    this.checkpointId =
      area === "entry"
        ? "school-entry"
        : area === "development"
          ? "development-lab"
          : area === "automation"
            ? "automation-lab"
            : "integration-area";
    this.save();
    this.emit(
      this.t(`Área: ${this.areaLabel()}.`, `Area: ${this.areaLabel()}.`),
    );
  }
  areaLabel() {
    return this.area === "entry"
      ? this.t("entrada da escola", "school entrance")
      : this.area === "development"
        ? this.t("laboratório de desenvolvimento", "development lab")
        : this.area === "automation"
          ? this.t("laboratório de automação", "automation lab")
          : this.t("desafio integrador", "integration challenge");
  }
  transitionTo(area: AreaId) {
    if (this.controlsLocked || this.area === area) return;
    this.controlsLocked = true;
    this.emit(
      this.t(
        "Transição de ambiente em andamento.",
        "Environment transition in progress.",
      ),
    );
    this.time.delayedCall(420, () => {
      this.player.setPosition(72, 273);
      this.controlsLocked = false;
      this.buildArea(area);
      this.setAnimation("idle");
    });
  }
  collectSkill(item: Phaser.Physics.Arcade.Image) {
    const id = item.getData("skill") as SkillId;
    if (this.skills.has(id)) return;
    this.skills.add(id);
    item.destroy();
    this.save();
    this.emit(
      this.t(
        `Habilidade adquirida: ${id === "programming" ? "CODE" : id.toUpperCase()}.`,
        `Skill acquired: ${id === "programming" ? "CODE" : id.toUpperCase()}.`,
      ),
    );
  }
  activateCheckpoint() {
    this.checkpointX = this.player.x;
    this.checkpointY = 273;
  }
  setChallenge(challenge: ChallengeId) {
    this.challenge = challenge;
    this.challengeStep = challenge === "sql" ? 0 : this.challengeStep;
    this.controlsLocked = true;
    this.setAnimation("interact");
    this.emit(
      this.t(
        "Desafio disponível no painel.",
        "Challenge available at the panel.",
      ),
    );
  }
  resolveChallenge(challenge: ChallengeId, answer: string) {
    if (this.challenge !== challenge) return;
    if (challenge === "sql") {
      if (answer !== "ACTIVE") {
        this.emit(
          this.t(
            "Consulta incompleta: procure registros ativos.",
            "Incomplete query: look for active records.",
          ),
        );
        return;
      }
      this.skills.add("sql");
      this.databaseMechanismActive = true;
      this.challenge = null;
      this.controlsLocked = false;
      this.save();
      this.emit(
        this.t(
          "SQL concluído. Os registros ativos alimentam o mecanismo.",
          "SQL complete. Active records feed the mechanism.",
        ),
      );
      return;
    }
    const expected =
      challenge === "automation"
        ? ["sensor", "motor", "actuator", "logic"]
        : ["logic", "code", "sql", "auto"];
    if (answer !== expected[this.challengeStep]) {
      this.challengeStep = 0;
      this.emit(
        this.t(
          "Sequência reiniciada: observe o ciclo e tente novamente.",
          "Sequence reset: observe the cycle and try again.",
        ),
      );
      return;
    }
    this.challengeStep += 1;
    if (this.challengeStep < expected.length) {
      this.emit(
        this.t(
          "Sinal correto. O próximo componente aguarda.",
          "Correct signal. The next component is waiting.",
        ),
      );
      return;
    }
    this.challenge = null;
    this.challengeStep = 0;
    this.controlsLocked = false;
    if (challenge === "automation") {
      this.skills.add("automation");
      this.automationActive = true;
      this.save();
      this.emit(
        this.t(
          "AUTO concluído. Esteiras e plataformas foram ativadas.",
          "AUTO complete. Conveyors and platforms are active.",
        ),
      );
    } else {
      this.integratorReady = true;
      if (this.door) this.door.clearTint();
      this.emit(
        this.t(
          "Integração concluída. A saída está disponível.",
          "Integration complete. The exit is available.",
        ),
      );
    }
  }
  respawn(reason: "bug" | "fall") {
    if (
      this.controlsLocked ||
      this.gameOver ||
      this.time.now < this.hazardCooldownUntil
    )
      return;
    this.energy -= 1;
    this.controlsLocked = true;
    this.hazardCooldownUntil = this.time.now + 850;
    this.setAnimation("hurt");
    this.player.setVelocity(0, 0);
    this.player.body!.enable = false;
    this.playerVisual.setAlpha(0.45);
    if (this.energy <= 0) {
      this.gameOver = true;
      this.physics.world.pause();
      this.emit(
        this.t(
          "Energia esgotada. Reinicie o World 01.",
          "Energy depleted. Restart World 01.",
        ),
      );
      return;
    }
    this.emit(
      reason === "fall"
        ? this.t(
            "Queda detectada. Retornando ao checkpoint.",
            "Fall detected. Returning to checkpoint.",
          )
        : this.t(
            "BUG detectado. Retornando ao checkpoint.",
            "BUG detected. Returning to checkpoint.",
          ),
    );
    this.time.delayedCall(300, () => {
      this.player.setPosition(this.checkpointX, this.checkpointY);
      this.player.body!.enable = true;
      this.playerVisual.setAlpha(1);
      this.controlsLocked = false;
      this.previousGrounded = true;
      this.setAnimation("idle");
    });
  }
  togglePause() {
    if (this.gameOver || this.challenge) return;
    this.physics.world.isPaused = !this.physics.world.isPaused;
    this.emit(
      this.physics.world.isPaused
        ? this.t("Jogo pausado.", "Game paused.")
        : this.t("Jogo retomado.", "Game resumed."),
    );
  }
  update() {
    if (!this.player) return;
    this.playerVisual
      .setPosition(this.player.x, this.player.y + 8)
      .setFlipX(this.player.flipX);
    if (this.bug?.body) {
      if (this.bug.x <= 490) this.bugDirection = 1;
      if (this.bug.x >= 552) this.bugDirection = -1;
      this.bug
        .setVelocityX(18 * this.bugDirection)
        .setFlipX(this.bugDirection < 0);
    }
    if (this.controlsLocked || this.gameOver) return;
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const left =
      this.cursors.left.isDown || this.keys.A.isDown || this.virtual.left;
    const right =
      this.cursors.right.isDown || this.keys.D.isDown || this.virtual.right;
    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.keys.W) ||
      Phaser.Input.Keyboard.JustDown(this.keys.SPACE) ||
      this.virtual.jump;
    const interact =
      Phaser.Input.Keyboard.JustDown(this.keys.E) || this.virtual.interact;
    this.virtual.jump = false;
    this.virtual.interact = false;
    if (jumpPressed) this.jumpBufferUntil = this.time.now + 120;
    if (this.keys.ESC && Phaser.Input.Keyboard.JustDown(this.keys.ESC))
      this.togglePause();
    if (left) {
      this.player.setAccelerationX(-720);
      this.player.setFlipX(true);
    } else if (right) {
      this.player.setAccelerationX(720);
      this.player.setFlipX(false);
    } else this.player.setAccelerationX(0);
    const wasGrounded = this.previousGrounded;
    if (body.blocked.down) this.coyoteUntil = this.time.now + 90;
    if (
      this.jumpBufferUntil > this.time.now &&
      this.coyoteUntil > this.time.now
    ) {
      this.player.setVelocityY(-330);
      this.jumpBufferUntil = 0;
      this.coyoteUntil = 0;
      this.setAnimation("jump");
    }
    if (this.player.y > 410) this.respawn("fall");
    if (this.checkpoint && Math.abs(this.player.x - this.checkpoint.x) < 24)
      this.activateCheckpoint();
    if (
      interact &&
      this.terminal &&
      Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.terminal.x,
        this.terminal.y,
      ) < 54
    ) {
      if (this.area === "entry") {
        if (this.skills.has("logic") && this.skills.has("programming")) {
          this.terminalActive = true;
          this.transitionTo("development");
        } else
          this.emit(
            this.t(
              "Terminal bloqueado: adquira LOGIC e CODE.",
              "Terminal locked: acquire LOGIC and CODE.",
            ),
          );
      } else if (this.area === "development") {
        if (!this.skills.has("sql")) this.setChallenge("sql");
        else this.emit(this.t("SQL já concluído. Vá até a porta verde à direita e pressione E.", "SQL is complete. Go to the green door on the right and press E."));
      } else if (this.area === "automation") {
        if (!this.skills.has("automation")) this.setChallenge("automation");
        else this.emit(this.t("AUTO já concluído. Vá até a porta verde à direita e pressione E.", "AUTO is complete. Go to the green door on the right and press E."));
      } else if (!this.integratorReady) this.setChallenge("integrator");
      else this.emit(this.t("Integração pronta. Vá até a saída verde e pressione E.", "Integration is ready. Go to the green exit and press E."));
    }
    if (
      interact &&
      this.door &&
      Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.door.x,
        this.door.y,
      ) < 54
    ) {
      if (this.area === "development" && this.skills.has("sql"))
        this.transitionTo("automation");
      else if (this.area === "automation" && this.skills.has("automation"))
        this.transitionTo("final");
      else if (this.area === "final" && this.integratorReady) {
        this.setAnimation("celebrate");
        this.emit(
          this.t(
            "World 01 concluído. Formação técnica em desenvolvimento e automação integrada.",
            "World 01 complete. Technical training in development and integrated automation.",
          ),
          true,
        );
        this.scene.pause();
        return;
      } else
        this.emit(
          this.t(
            "A porta ainda depende de uma competência ativa.",
            "The door still depends on an active skill.",
          ),
        );
    }
    if (!body.blocked.down)
      this.setAnimation(body.velocity.y < 0 ? "jump" : "fall");
    else if (!wasGrounded) {
      this.landUntil = this.time.now + 120;
      this.setAnimation("land");
    } else if (this.landUntil > this.time.now) this.setAnimation("land");
    else if (Math.abs(body.velocity.x) > 12) this.setAnimation("walk");
    else this.setAnimation("idle");
    this.previousGrounded = body.blocked.down;
  }
  setAnimation(state: AnimState) {
    if (this.currentAnim === state && this.player.anims.isPlaying) return;
    this.currentAnim = state;
    this.player.anims.play(`lm-${state}`, true);
    this.playerVisual?.anims.play(`lm-${state}`, true);
  }
}

export default function GameContainer({ locale, onClose }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const game = useRef<Phaser.Game | null>(null);
  const [status, setStatus] = useState<GameStatus>({
    message:
      locale === "pt"
        ? "Aprenda os controles e encontre LOGIC e CODE."
        : "Learn the controls and find LOGIC and CODE.",
    skills: [],
    remaining: ALL_SKILLS,
    available: ["logic", "programming"],
    complete: false,
    gameOver: false,
    paused: false,
    checkpoint: "school-entry",
    energy: 3,
    progress: 0,
    objective:
      locale === "pt"
        ? "Colete LOGIC e CODE; depois aproxime-se do terminal e pressione E."
        : "Collect LOGIC and CODE; then approach the terminal and press E.",
    area: "entry",
    challenge: null,
    challengeStep: 0,
  });
  useEffect(() => {
    if (!host.current) return;
    const scene = new World01Scene(locale, setStatus);
    const hostElement = host.current;
    const focusCanvas = () => game.current?.canvas?.focus();
    hostElement.replaceChildren();
    hostElement.addEventListener("pointerdown", focusCanvas);
    game.current = new Phaser.Game({
      type: Phaser.AUTO,
      width: VIEW_WIDTH,
      height: VIEW_HEIGHT,
      parent: hostElement,
      backgroundColor: "#101b2c",
      render: { antialias: false, pixelArt: true, roundPixels: true },
      physics: {
        default: "arcade",
        arcade: { gravity: { x: 0, y: 920 }, debug: false },
      },
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      scene,
    });
    return () => {
      hostElement.removeEventListener("pointerdown", focusCanvas);
      game.current?.destroy(true);
      game.current = null;
      hostElement.replaceChildren();
    };
  }, [locale]);
  const currentScene = () =>
    game.current?.scene.getScene("World01Scene") as World01Scene | undefined;
  const send = (key: "left" | "right" | "jump" | "interact") => {
    const scene = currentScene();
    if (scene) scene.virtual[key] = true;
  };
  const restart = () => currentScene()?.scene.restart();
  const labels: Record<SkillId, string> = {
    logic: "LOGIC",
    programming: "CODE",
    sql: "SQL",
    automation: "AUTO",
  };
  const icons: Record<SkillId, string> = {
    logic: "◇",
    programming: "⌘",
    sql: "▦",
    automation: "⚙",
  };
  const challengeChoices = status.challenge
    ? CHALLENGE_OPTIONS[status.challenge]
    : [];
  return (
    <div className="quest-game-shell">
      <div className="quest-game-top">
        <div className="quest-hud-title">
          <span className="mono">WORLD 01 / {status.area.toUpperCase()}</span>
          <small>{status.checkpoint}</small>
        </div>
        <div className="quest-hud-metrics">
          <span
            className="quest-hud-energy"
            aria-label={`${status.energy} ${locale === "pt" ? "vidas restantes" : "energy remaining"}`}
          >
            {[0, 1, 2].map((slot) => (
              <i key={slot} className={slot < status.energy ? "is-on" : ""} />
            ))}
          </span>
          <span
            className="quest-hud-progress"
            aria-label={`${status.progress}% ${locale === "pt" ? "de habilidades" : "skills"}`}
          >
            {status.progress}%
          </span>
        </div>
        <button type="button" onClick={() => currentScene()?.togglePause()}>
          {status.paused
            ? locale === "pt"
              ? "Retomar"
              : "Resume"
            : locale === "pt"
              ? "Pausar"
              : "Pause"}
        </button>
        <button type="button" onClick={onClose}>
          {locale === "pt" ? "Fechar" : "Close"}
        </button>
      </div>
      <div className="quest-hud-row">
        <div className="quest-hud-objective">
          <span className="eyebrow">
            {locale === "pt" ? "OBJETIVO" : "OBJECTIVE"}
          </span>
          <strong>{status.objective}</strong>
          <small role="status">{status.message}</small>
        </div>
        <div
          className="quest-hud-skills quest-hud-skill-grid"
          aria-label={
            locale === "pt" ? "Inventário de habilidades" : "Skill inventory"
          }
        >
          {ALL_SKILLS.map((skill) => (
            <span
              key={skill}
              className={
                status.skills.includes(skill)
                  ? "is-acquired"
                  : status.available.includes(skill)
                    ? "is-available"
                    : "is-locked"
              }
              title={labels[skill]}
            >
              <b>{icons[skill]}</b>
              {labels[skill]}
            </span>
          ))}
        </div>
      </div>
      <div className="quest-canvas" ref={host} />
      {status.challenge && (
        <div className="quest-challenge-panel">
          <span className="eyebrow">
            {status.challenge === "sql"
              ? "SQL / DATA RECOVERY"
              : status.challenge === "automation"
                ? "AUTO / CONTROL LOOP"
                : "INTEGRATION / WORLD 01"}
          </span>
          <p>{status.objective}</p>
          <div className="quest-challenge-options">
            {challengeChoices.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() =>
                  currentScene()?.resolveChallenge(status.challenge!, choice)
                }
              >
                {status.challenge === "sql"
                  ? `status = '${choice}'`
                  : choice.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
      {(status.paused || status.gameOver || status.complete) && (
        <div className="quest-state-overlay">
          <div className="quest-state-card">
            <span className="eyebrow">
              {status.complete
                ? "WORLD 01 / COMPLETE"
                : status.gameOver
                  ? "SYSTEM RECOVERY"
                  : "PAUSED"}
            </span>
            <h3>
              {status.complete
                ? locale === "pt"
                  ? "The Beginning concluído"
                  : "The Beginning complete"
                : status.gameOver
                  ? locale === "pt"
                    ? "Energia esgotada"
                    : "Energy depleted"
                  : locale === "pt"
                    ? "Jogo pausado"
                    : "Game paused"}
            </h3>
            <p>
              {status.complete
                ? locale === "pt"
                  ? "Técnico em Desenvolvimento de Sistemas + Automação Industrial representados nesta etapa."
                  : "Systems Development + Industrial Automation technical training represented in this stage."
                : status.gameOver
                  ? locale === "pt"
                    ? "Reinicie sem perder o contexto do World 01."
                    : "Restart without losing the World 01 context."
                  : status.objective}
            </p>
            <div>
              <button
                type="button"
                onClick={() => currentScene()?.togglePause()}
                disabled={status.complete || status.gameOver}
              >
                {locale === "pt" ? "Continuar" : "Resume"}
              </button>
              <button type="button" onClick={restart}>
                {status.complete
                  ? locale === "pt"
                    ? "Jogar novamente"
                    : "Play again"
                  : locale === "pt"
                    ? "Reiniciar"
                    : "Restart"}
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="quest-touch-controls">
        <button
          type="button"
          onPointerDown={() => send("left")}
          aria-label={locale === "pt" ? "Mover para esquerda" : "Move left"}
        >
          ←
        </button>
        <button
          type="button"
          onPointerDown={() => send("right")}
          aria-label={locale === "pt" ? "Mover para direita" : "Move right"}
        >
          →
        </button>
        <button
          type="button"
          onPointerDown={() => send("jump")}
          aria-label={locale === "pt" ? "Pular" : "Jump"}
        >
          ↑
        </button>
        <button
          type="button"
          onPointerDown={() => send("interact")}
          aria-label={locale === "pt" ? "Interagir" : "Interact"}
        >
          E
        </button>
      </div>
      <p className="quest-controls mono">
        A/D ou setas · Espaço/W para pular · E para interagir · Esc para pausar
      </p>
    </div>
  );
}
