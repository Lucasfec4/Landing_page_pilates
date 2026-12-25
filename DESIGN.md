---
version: "2.0"
name: Imagem Corporal — Official Logo Palette (Walnut Brown & Eucalyptus Green)
description: Sistema visual modernista derivado diretamente das 6 cores da logo oficial da Imagem Corporal, tendo o Marrom Nogueira e o Verde Eucalipto como cores principais sobre base fria de pedra (#EAEAEA / #F4F5F3).
colors:
  canvas: "#F4F5F3"
  surface: "#FAFBFA"
  stone: "#EAEAE8"
  border: "#D7D8D2"
  border-strong: "#C1C2B6"
  ink: "#212522"
  muted: "#525852"
  brown-brand: "#7F6E50"
  brown: "#584B35"
  brown-hover: "#463B29"
  brown-panel: "#3D3424"
  brown-soft: "#EFEBE4"
  green-brand: "#788F72"
  green: "#4B6046"
  green-hover: "#3D4F39"
  green-soft: "#E6ECE4"
  olive-sand: "#BCB99A"
  terracotta: "#B76033"
  peach-sand: "#E5C7AE"
  peach-soft: "#F6EDE5"
  on-dark: "#F6F7F5"
  on-dark-muted: "#D6D4C8"
typography:
  headline-display:
    fontFamily: Instrument Serif
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Instrument Serif
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Instrument Serif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Outfit
    fontSize: 18px
    fontWeight: 300
    lineHeight: 1.65
  body-md:
    fontFamily: Outfit
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Outfit
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: Outfit
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 4px
  md: 6px
  lg: 10px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
components:
  button-primary-brown:
    backgroundColor: "{colors.brown}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.md}"
    padding: 14px
  button-primary-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.md}"
    padding: 14px
  card-editorial:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 28px
---

# Imagem Corporal — Design Specification (Paleta Oficial da Logo)

## Overview

Sistema visual construído diretamente a partir da **logo oficial do Imagem Corporal - Espaço de Pilates e Estética**, preservando a arquitetura modernista e serena (`Instrument Serif` + `Outfit`, cantos precisos de `6px`–`10px` e divisórias finas de `1px`) com **Marrom** e **Verde** como protagonistas.

## Colors

Extraídas pixel a pixel do símbolo oficial:
- **Marrom Principal (`#7F6E50` na logo · `#584B35` UI alto contraste · `#3D3424` painel profundo):** cor de assinatura institucional, usada nos CTAs principais, no painel escuro de agendamento e em detalhes estruturais.
- **Verde Principal (`#788F72` na logo · `#4B6046` UI alto contraste · `#E6ECE4` névoa fria):** segunda cor protagonista, aplicada nos destaques tipográficos em itálico, selos de credenciamento, seção institucional em névoa verde-fria e ação dedicada de Pilates.
- **Base Fria (`#EAEAE8` da logo · `#F4F5F3` canvas · `#FAFBFA` cards):** fundo neutro-frio silencioso que mantém a sensação de tranquilidade e modernidade.
- **Cores Secundárias da Logo (apoio pontual):** Oliva-Areia (`#BCB99A`), Terracota (`#B76033`) e Areia-Pêssego (`#E5C7AE` / `#F6EDE5`), usadas com parcimônia em micro-detalhes e tags para conectar o layout ao símbolo da marca sem competir com o marrom e o verde.

## Typography

- **Títulos (`Instrument Serif`):** serifa editorial moderna e escultural.
- **Corpo e Botões (`Outfit`):** geométrica limpa e leve (pesos 300 a 500).

## Do's and Don'ts

- **Do** manter o Marrom (`brown`) e o Verde (`green`) como cores dominantes de ação, destaque e superfície.
- **Do** usar as cores secundárias da logo (`terracotta`, `peach-sand`, `olive-sand`) apenas em pequenos pontos de apoio.
- **Do** garantir contraste WCAG AA/AAA em todos os botões e textos.
