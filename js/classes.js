(function(root){'use strict';
const catalog={warrior:{name:'Guerreiro',focus:'Força Bruta · Musculação',paths:{berserker:['Berserker','Rei Berserker'],titan:['Titã','Rei dos Titãs']}},archer:{name:'Arqueiro',focus:'Agilidade · CrossFit/HYROX',paths:{predator:['Predador','Rei dos Predadores'],hunter:['Caçador','Rei dos Caçadores']}},mage:{name:'Mago',focus:'Versatilidade · Híbrido',paths:{battle:['Mago de Batalha','Rei da Batalha'],arcane:['Arquimago','Rei Arcano']}}};
const own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
function normalize(raw){const branch=own(catalog,raw?.branch)?raw.branch:null;return {branch,path:branch&&own(catalog[branch].paths,raw?.path)?raw.path:null};}
function view(raw,level){const {branch,path}=normalize(raw);if(level<=10)return {name:'Iniciante',options:[]};if(!branch)return {name:'Despertar pendente',options:Object.entries(catalog).map(([id,c])=>({id,name:c.name+' — '+c.focus}))};const c=catalog[branch];if(level<25)return {name:c.name,options:[]};if(!path)return {name:c.name,options:Object.entries(c.paths).map(([id,p])=>({id,name:p[0]}))};return {name:c.paths[path][level>=51?1:0],options:[]};}
function choose(raw,level,id){const s=normalize(raw);if(!view(s,level).options.some(o=>o.id===id))throw Error('Escolha indisponível');return s.branch?{...s,path:id}:{branch:id,path:null};}
const api={normalize,view,choose};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SystemClasses=api;
})(globalThis);
