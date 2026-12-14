# Project Film 001 — AI Fraud Detection

Novo corte do showcase do Portfolio V2. O filme não usa prints: as telas são componentes HTML/CSS reconstruídos a partir dos fluxos, labels e arquitetura verificados no runtime local de `/home/lucianojr/pi-c1/`. A V1 reprovada permanece preservada para comparação.

## Render

- composição: `ProjectFilm002` — V5 pacing, interface assembly and sound pass
- duração: 42 segundos
- formato: 1920×1080, 30 fps, H.264 + AAC mono 48 kHz
- saída: `renders/v5-final.mp4`

```bash
npm install
npm run lint
npm run render:v4
```

O comando gera o master silencioso em `renders/v5-silent.mp4`; o arquivo entregue `renders/v5-final.mp4` recebe uma camada discreta de sound design, sem voz ou música.

As capturas em `assets/screenshots/` e `renders/v1-rejected.mp4` são mantidas somente como baseline da versão anterior. O source project não é modificado por este pacote.
