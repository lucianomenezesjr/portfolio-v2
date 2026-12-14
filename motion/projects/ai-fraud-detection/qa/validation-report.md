# Validation report — Project Film 005

Data da validação: 2026-12-09

## Evidências

- Fonte: `/home/lucianojr/pi-c1/`
- V1 preservada: `renders/v1-rejected.mp4`
- Código HTML: `src/HtmlScreens.tsx`, `src/ProjectFilmV2.tsx`, `src/MotionPrimitives.tsx`
- Frames revisados: `renders/v2-frames/00-opening.png` a `07-closing.png` e frames de transição `final-0` a `final-899`
- Contact sheet: `renders/v2-contact-sheets/v2-final-contact-sheet.jpg`
- Filme anterior: `renders/v2-final.mp4`
- Filme atual: `renders/v5-final.mp4`

## Resultados

| Gate | Comando/evidência | Resultado |
| --- | --- | --- |
| Typecheck | `npm run lint` | PASS |
| Still render | `npm run still` | PASS |
| Full render | `npm run render:v5` | PASS — 1260/1260 |
| Container | `ffprobe` | PASS — H.264, 1920×1080, 30 fps |
| Duração | `ffprobe` | PASS — 42.000 s |
| Áudio | streams do MP4 | PASS — AAC mono, 48 kHz, sound design discreto |
| Inspeção visual | contact sheet + 6 stills | PASS |

## Observações

O material é um corte editorial totalmente HTML/CSS/SVG na camada de produto. A V5 dá mais tempo à leitura, substitui a montagem agressiva por revelação modular, cria uma ação operacional concreta (`VIEW EVIDENCE`), revela hops progressivos no grafo e fecha com a cadeia signal → investigation → traceable case. A V1–V4 continuam disponíveis para comparação; a integração do poster/filme no portfólio depende da aprovação deste corte.
