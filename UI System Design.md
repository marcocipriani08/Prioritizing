# UI System Design
**Progetto:** Interactive Presentation Website – Task Prioritization

## Principi di Design
- [cite_start]L'interfaccia deve sembrare un software premium, non una presentazione[cite: 567].
- [cite_start]Consistenza > Varietà; interfaccia invisibile[cite: 569, 571].

## Layout e Spacing
- [cite_start]Griglia 12 colonne, max width 1440px[cite: 574, 576].
- [cite_start]Padding sezione: 120px top/bottom[cite: 580, 581].
- [cite_start]Spacing costante (8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px) [cite: 588-595].

## Componenti
- [cite_start]**Glass Morphism:** Backdrop blur 24px, opacità base 0.05 [cite: 610-614].
- [cite_start]**Interactive Matrix:** Hover per evidenziare, click per espandere [cite: 700-703].
- [cite_start]**Decision Engine:** Workspace interattivo con animazioni di outcome [cite: 708-714].
- [cite_start]**Iconografia:** Solo outline, stroke coerente, stile minimale [cite: 756-758].

## Motion System
- [cite_start]Durate: Fast (200ms), Normal (400ms), Slow (700ms), Cinematic (1000-1500ms) [cite: 784-791].
- [cite_start]Effetti permessi: Fade, Blur Reveal, Parallax, Mask Reveal, Sticky, Morph [cite: 798-807].
- [cite_start]Effetti vietati: Bounce, Flip, Elastic, Shake [cite: 809-814].