// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import type { Accessory, Slot } from './types'
import umbrella from './extra/umbrella'
import bow from './head/bow'
import crown from './head/crown'
import flowers from './head/flowers'
import tophat from './head/tophat'
import cap from './head/cap'
import { mariocap, luigicap, wariocap, waluigicap, firefightercap } from './head/gamecaps'
import grad from './head/grad'
import wizard from './head/wizard'
import propeller from './head/propeller'
import cateye from './face/cateye'
import round from './face/round'
import { starglasses, heartglasses, hypnoglasses } from './face/funnyglasses'
import sunglasses from './face/sunglasses'
import nerd from './face/nerd'
import headphone from './face/headphone'
import lipstick from './face/lipstick'
import pearls from './neck/pearls'
import bowtie from './neck/bowtie'
import tie from './neck/tie'
import scarf from './neck/scarf'
import neckerchief from './neck/neckerchief'
import goldchain from './neck/goldchain'
import punk from './neck/punk'
import badge from './neck/badge'
import shower from './head/shower'
import beanie from './head/beanie'
import birthday from './head/birthday'
import bandana from './head/bandana'
import towel from './head/towel'
import bubbles from './extra/bubbles'
import dumbbell from './extra/dumbbell'
import knife from './extra/knife'
import coffee from './extra/coffee'
import purpleduck from './extra/purpleduck'
import pirate from './head/pirate'
import sailor from './head/sailor'
import santa from './head/santa'
import devil from './head/devil'
import angel from './head/angel'
import unicorn from './head/unicorn'
import mohawk from './head/mohawk'
import emo from './head/emo'
import bunny from './head/bunny'
import orange from './head/orange'
import eyepatch from './face/eyepatch'
import mustache from './face/mustache'
import beard from './face/beard'
import laptop from './extra/laptop'
import skate from './extra/skate'
import fan from './extra/fan'
import camera from './extra/camera'
import gamepad from './extra/gamepad'
import guitar from './extra/guitar'
import { blackcat, orangecat, whitecat, tabbycat } from './extra/kittens'
import capybara from './extra/capybara'
import paintbrush from './extra/paintbrush'
import easel from './extra/easel'
import backpack from './extra/backpack'
import {
  lanyardsunflower,
  lanyardpuzzle,
  lanyardinfinity,
  lanyardautism,
  lanyardpurple,
  lanyardwhite,
  lanyardtrans,
} from './neck/lanyards'

export type { Accessory, Slot }

export const accessories: Accessory[] = [
  umbrella,
  bow,
  crown,
  flowers,
  tophat,
  cap,
  mariocap,
  luigicap,
  wariocap,
  waluigicap,
  firefightercap,
  grad,
  wizard,
  propeller,
  cateye,
  round,
  starglasses,
  heartglasses,
  hypnoglasses,
  sunglasses,
  nerd,
  headphone,
  lipstick,
  pearls,
  bowtie,
  tie,
  scarf,
  neckerchief,
  goldchain,
  punk,
  badge,
  lanyardsunflower,
  lanyardpuzzle,
  lanyardinfinity,
  lanyardautism,
  lanyardpurple,
  lanyardwhite,
  lanyardtrans,
  shower,
  beanie,
  birthday,
  bandana,
  towel,
  bubbles,
  dumbbell,
  knife,
  coffee,
  purpleduck,
  pirate,
  sailor,
  santa,
  devil,
  angel,
  unicorn,
  mohawk,
  emo,
  bunny,
  orange,
  eyepatch,
  mustache,
  beard,
  laptop,
  skate,
  fan,
  camera,
  gamepad,
  guitar,
  blackcat,
  orangecat,
  whitecat,
  tabbycat,
  capybara,
  paintbrush,
  easel,
  backpack,
]

export const slots: Slot[] = ['head', 'face', 'neck', 'extra']
