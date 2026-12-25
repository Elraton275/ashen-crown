'use strict';
/* socle.js — ce que les anciens modules de décor attendent : mondes, arènes, réglages */
const ZN=['vhal','foret','marais','mont','desert','enfer','cita','neant','ys','cendre','orage','lune','trone'];
const ZONES={},ARENAS={},TOWNS={},NPCS={},MOBS={},QUESTS={},VISITS={};for(const z of ZN)ZONES[z]={i:ZN.indexOf(z),tree:[],alt:[],deco:[],pois:[],roads:[],areas:[]};
for(const k of['garrick','sylvara','morghul','tharok','azhar','ignaroth','aldren','vael','arena','morwenna','vorgane','skarn','horloger','creancier'])ARENAS[k]={p:[]};
