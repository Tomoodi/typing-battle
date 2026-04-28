// ── Word list ───────────────────────────────────────────────────────
const WORDS = [
    // 3-letter
    'arc','ash','axe','bay','bit','bow','bug','cap','cog','dew',
    'dim','dip','elk','eve','fin','fog','fur','gap','gel','gin',
    'gun','gut','hex','hub','hug','hum','hut','imp','ink','ivy',
    'jaw','jot','jug','keg','kid','lab','led','lid','lip','lit',
    'log','lug','mob','mop','mud','mug','oak','oar','orb','ore',
    'owl','pad','paw','peg','pet','pig','pod','pub','pug','pun',
    'rag','ram','rap','rib','rig','rim','rob','rod','rug','sag',
    'sap','ski','sky','sob','spa','spy','tab','tan','tar','toe',
    'toy','tub','wag','wax','yak','yam','yew','zap','zen','zip',
    // 4-letter
    'able','acid','aged','apex','arch','army','atom','axle','bail',
    'bake','bale','band','bang','bank','bare','bark','base','bash',
    'bead','beam','bean','beat','bell','belt','bind','bite','blot',
    'blow','blur','bold','bolt','bond','bone','boom','bout','brew',
    'brow','bulb','bulk','bull','bump','burn','byte','cage','cake',
    'calm','cane','card','cart','cave','cell','char','chat','chip',
    'cite','city','clam','clap','claw','clay','clip','clot','coil',
    'coin','cold','colt','comb','cone','cook','cool','cope','core',
    'corn','cozy','cram','crop','crow','cube','cure','curl','dare',
    'dart','dash','data','dawn','dead','deal','deck','deed','deep',
    'deft','deny','dice','diet','dime','dire','dirt','dive','dock',
    'dome','drag','draw','drip','drop','drum','dual','duel','duke',
    'dull','dump','dusk','dust','duty','earl','earn','ease','east',
    'edge','epic','evil','exam','exit','face','fact','fade','fail',
    'fake','fall','fame','fare','farm','fast','fate','feat','fell',
    'felt','fern','film','fine','firm','fish','fist','flag','flat',
    'flaw','flea','flip','flow','foam','fold','fond','font','food',
    'fool','ford','fork','form','fort','fray','frog','fuel','fume',
    'fund','fuse','fuzz','gale','game','gate','gaze','gear','glee',
    'glow','glue','goal','gold','gust','guts','hack','hail','hair',
    'half','hall','halt','hand','hang','hard','harm','hash','haul',
    'hawk','haze','head','heal','heap','heat','heel','helm','help',
    'herb','herd','hero','hide','hill','hint','hire','hold','hole',
    'hook','hope','horn','host','hour','hulk','hunt','hurt','husk',
    'idea','inch','iron','isle','item','jade','jail','jerk','jolt',
    'jump','keen','keep','kill','kind','king','kiss','knit','lack',
    'lake','lame','lamp','land','lane','lash','last','late','lead',
    'leaf','lean','leap','left','lend','lick','lift','like','limb',
    'lime','line','link','lion','list','live','load','loan','lock',
    'loft','lone','long','look','loom','loop','lore','loss','loud',
    'love','luck','lull','lure','lurk','lush','lust','mace','main',
    'make','mall','malt','mane','mark','mast','mate','maze','meal',
    'mean','meat','melt','memo','mesh','mild','mile','milk','mill',
    'mind','mine','mint','miss','mist','mock','mode','mole','monk',
    'moon','moss','moth','move','muck','mule','muse','musk','must',
    'myth','nail','name','neck','need','nest','next','nice','nick',
    'node','none','norm','nose','note','null','numb','oath','omen',
    'once','open','opus','oval','over','pace','pack','page','pain',
    'pair','pale','palm','park','part','pass','path','peak','peel',
    'pelt','pick','pier','pile','pine','pipe','plan','play','plea',
    'plot','plug','poem','poll','pond','pool','port','pose','pour',
    'prey','prod','prop','pull','pump','pure','push','race','rack',
    'rage','raid','rail','rain','rake','ramp','rank','rant','rash',
    'rate','rave','read','real','reap','reel','rely','rent','rest',
    'rice','rich','ride','rift','ring','riot','ripe','rise','risk',
    'road','roam','roar','robe','rock','role','roll','roof','room',
    'root','rope','rose','ruin','rule','rush','rust','safe','sage',
    'sail','sake','sale','salt','sand','sane','save','scan','scar',
    'seal','seed','seek','self','sell','send','shed','ship','shop',
    'shot','show','shut','sick','side','sign','silk','sing','sink',
    'site','size','skin','skip','slam','slap','slim','slip','slot',
    'slow','slug','snap','snip','snow','soar','sock','soil','sole',
    'song','soot','sore','sort','soul','sour','span','spin','spit',
    'spot','spur','stab','star','stay','stem','step','stir','stop',
    'stub','stun','suit','sung','sunk','sure','surf','swap','sway',
    'swim','tale','tall','tame','tank','tape','task','tear','tell',
    'tend','term','test','text','thaw','tick','tide','tile','till',
    'time','tire','toad','toll','tomb','tone','torn','toss','tour',
    'town','tray','trim','trio','trip','trod','trot','true','tube',
    'tune','turf','turn','tusk','type','ugly','undo','unit','urge',
    'vain','vale','vast','veil','vein','very','vest','vibe','view',
    'vile','vine','void','volt','vote','wade','wage','wake','walk',
    'wall','wane','warm','warp','wave','weak','weld','well','went',
    'west','wide','wild','will','wind','wine','wing','wink','wipe',
    'wire','wise','wish','wolf','wood','wool','word','worm','wrap',
    'yell','zero','zone',
    // 5-letter
    'abyss','adapt','adept','agile','agony','alert','alien','align',
    'alive','alter','amber','amble','amend','ample','angel','anger',
    'anvil','apple','apply','arise','armor','aroma','ashes','atlas',
    'avoid','award','azure','beach','beard','beast','began','bench',
    'birth','bison','blade','blank','blaze','bleak','blend','bless',
    'block','blood','bloom','board','boost','boxer','brace','brain',
    'brand','brave','bread','break','breed','brisk','broad','broke',
    'brook','brown','brush','build','burst','candy','carry','carve',
    'cedar','chain','chaos','charm','chase','cheap','check','cheek',
    'chess','chest','chief','chill','civic','claim','clamp','clash',
    'clean','clear','click','cliff','cling','clock','cloth','cloud',
    'coast','comet','coral','could','count','court','cover','crack',
    'craft','crane','crash','crawl','creak','creek','creep','crest',
    'crisp','cross','crowd','crown','cruel','crush','cycle','dance',
    'dense','depth','devil','digit','ditch','dizzy','dodge','doubt',
    'draft','drain','dread','dream','drill','drink','drive','drone',
    'drown','dwarf','dwell','eagle','earth','elite','empty','enemy',
    'enter','epoch','equip','error','essay','event','exact','extra',
    'fable','faint','faith','false','fancy','fatal','fault','feast',
    'fence','ferry','fever','field','fiend','fifth','fight','final',
    'flame','flank','flare','flask','flesh','flick','flint','flood',
    'floor','flour','fluff','flute','foggy','foray','forge','forth',
    'frame','frank','fraud','fresh','front','frost','fruit','funky',
    'fuzzy','gauge','ghost','giant','given','gland','glare','glint',
    'gloom','gloss','glyph','golem','grace','grade','grain','grand',
    'grant','graph','grasp','grass','grave','great','greed','green',
    'greet','grief','grind','groan','gross','group','grove','grunt',
    'guard','guile','gusto','hazel','heavy','hedge','helix','hinge',
    'hippo','hoard','holly','honor','horde','horse','hotel','house',
    'hover','human','humid','humor','hurry','hyena','hyper','image',
    'input','irony','issue','ivory','joust','judge','juicy','jumpy',
    'karma','knack','knave','kneel','knife','knock','koala','label',
    'lance','large','laser','latch','laugh','layer','leach','learn',
    'ledge','legal','level','lever','light','liner','lipid','liver',
    'lodge','logic','loose','lofty','lower','loyal','lucid','lucky',
    'lumpy','lunar','lunch','macho','magic','major','manor','maple',
    'march','match','mayor','medal','mercy','merge','merit','merry',
    'messy','metal','might','minor','mirth','model','moose','moral',
    'mount','mourn','mouse','mouth','muddy','murky','music','naive',
    'nasty','naval','nerve','never','nexus','night','noble','noisy',
    'notch','novel','nymph','occur','often','onset','orbit','order',
    'otter','outer','outdo','oxide','ozone','panel','panic','pasta',
    'patch','pause','pearl','pedal','perch','peril','perky','phase',
    'phone','photo','piano','piece','pilot','pixel','place','plain',
    'plane','plant','plank','plate','plead','plume','poach','point',
    'poise','polar','pouch','pound','power','press','pride','prime',
    'print','prior','prize','probe','prose','prove','prune','pulse',
    'pupil','purge','pygmy','queen','query','quest','queue','quick',
    'quiet','quota','quote','rabid','radar','raise','rally','ranch',
    'rapid','raven','reach','realm','rebel','reign','relax','renew',
    'repel','resin','retro','ridge','rifle','ripen','risen','rivet',
    'rival','river','robin','robot','rocky','rogue','rover','royal',
    'rugby','ruler','rural','rusty','saber','salvo','sandy','sauce',
    'savor','scalp','scare','scent','scout','scowl','scrap','scrub',
    'seize','sense','serum','serve','setup','sever','shade','shaft',
    'shake','shall','shame','shape','sharp','sheen','sheer','shelf',
    'shell','shift','shine','shock','shore','short','shout','siege',
    'sigma','silly','sixth','sixty','skill','skull','slack','slain',
    'slant','slash','slate','sleek','sleep','sleet','slick','slide',
    'slope','sloth','slump','smash','smell','smoke','snare','sneak',
    'solar','solid','solve','south','space','spark','spawn','speak',
    'spear','speed','spell','spend','spine','spite','split','spore',
    'sport','spray','squad','squat','squid','stack','staff','stage',
    'stain','stale','stamp','stand','stare','stark','start','state',
    'steal','steam','steel','steep','steer','stern','sting','stock',
    'stomp','stone','storm','stout','strap','stray','strip','strut',
    'study','stuff','stump','style','sugar','swamp','swarm','sweep',
    'sweet','swift','swipe','swirl','sword','synth','talon','tango',
    'taunt','tawny','terse','thick','third','thorn','three','tiger',
    'tight','titan','today','token','tonic','topaz','total','totem',
    'touch','tough','toxic','trace','track','trade','trail','train',
    'trait','tramp','trash','trend','trial','tribe','trick','troop',
    'trout','truck','trunk','tunic','twirl','twist','ultra','under',
    'unify','union','unite','until','upper','upset','urban','usurp',
    'utter','valid','valor','value','valve','vapor','vault','venom',
    'verge','verse','vigor','viral','virus','visor','vital','vivid',
    'vocal','voice','vortex','voter','waltz','waste','watch','water',
    'weave','wedge','weird','whale','wheat','wheel','witch','woman',
    'world','worry','worse','worth','wrath','wring','write','wrong',
    'xenon','yacht','young','youth',
    // 6-7 letter
    'abound','aerial','affirm','alight','alpine','altoid','ambush',
    'animal','answer','artery','artist','battle','beacon','bellow',
    'benign','blazer','blister','bolster','bonfire','border','bottle',
    'bounce','brutal','bubble','burden','butter','cackle','castle',
    'cattle','caving','center','chance','change','charge','chilled',
    'cipher','circle','citadel','clamor','clench','cobalt','combat',
    'coward','crafty','crater','credible','crisis','cursed','dagger',
    'danger','dazzle','debris','decide','defend','devour','dragon',
    'dreary','driven','empire','endure','engine','escape','evolve',
    'facade','fallen','famine','fathom','feline','fierce','filter',
    'finesse','flamer','flicker','follow','forest','frozen','furies',
    'gambit','garnet','glitch','goliath','gravel','grieve','grotto',
    'handle','harbor','harden','hazard','hidden','hunter','impact',
    'inferno','inject','insect','insist','intact','intend','invest',
    'invade','island','jester','jungle','kennel','kindle','lambda',
    'lancer','lender','lethal','linear','liquid','listen','marble',
    'meadow','menace','method','mirror','mortal','motion','motive',
    'muddle','mystic','nebula','needle','nimble','noodle','notify',
    'novice','obtain','offend','origin','parrot','patrol','pebble',
    'peddle','pirate','planet','plunge','portal','prefix','prison',
    'quartz','radial','rattle','ravage','recoil','remedy','remote',
    'render','repair','rescue','reveal','revolt','ritual','rocket',
    'rotate','ruckus','saddle','salmon','sample','savage','scorch',
    'scream','scroll','sector','shrink','signal','simple','single',
    'sister','sketch','sleeve','smirk','socket','spiral','splice',
    'sprint','squall','stable','stench','stoker','strain','strife',
    'stream','strict','strike','strong','subtle','summit','superb',
    'switch','symbol','system','tangle','target','tassel','tavern',
    'tender','tendon','terror','tether','thrive','timber','toggle',
    'torque','turret','typhoon','unkind','vacuum','valiant','vector',
    'vernal','vessel','vision','warden','warzone','welder','wicked',
    'winner','wisdom','wonder','yellow','zenith',
];

// ── Difficulty config ───────────────────────────────────────────────
const DIFF = {
    easy:   { speed: 35,  spawn: 3500, max: 4, cpu: [9000, 17000] },
    medium: { speed: 55,  spawn: 2500, max: 5, cpu: [4000,  8000] },
    hard:   { speed: 90,  spawn: 1800, max: 6, cpu: [1500,  3500] },
};

const HEAL_INTERVAL  = 7;   // every N player spawns, one is a heal word
const SPEED_INTERVAL = 25;  // seconds between speed escalations
const SPEED_FACTOR   = 1.13;

let currentDiff = 'easy';
let game = null;

// ── Screen helpers ──────────────────────────────────────────────────
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// ── Title ───────────────────────────────────────────────────────────
document.querySelectorAll('.diff-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDiff = btn.dataset.diff;
    });
});

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('retry-btn').addEventListener('click', startGame);
document.getElementById('menu-btn').addEventListener('click', () => showScreen('title-screen'));

function startGame() {
    if (game) game.destroy();
    showScreen('game-screen');
    countdown(() => { game = new Game(currentDiff); });
}

// ── Countdown ───────────────────────────────────────────────────────
function countdown(onDone) {
    const overlay = document.getElementById('countdown-overlay');
    const numEl   = document.getElementById('countdown-num');
    const steps   = ['3', '2', '1', 'GO!'];
    let i = 0;
    overlay.classList.remove('hidden');
    function step() {
        numEl.textContent = steps[i];
        numEl.style.animation = 'none';
        void numEl.offsetWidth;
        numEl.style.animation = '';
        i++;
        if (i < steps.length) {
            setTimeout(step, 850);
        } else {
            setTimeout(() => { overlay.classList.add('hidden'); onDone(); }, 600);
        }
    }
    step();
}

// ── WordEl ───────────────────────────────────────────────────────────
class WordEl {
    constructor(text, x, fieldEl, isCpu, type = 'normal') {
        this.text   = text;
        this.x      = x;
        this.y      = -34;
        this.active = true;
        this.isCpu  = isCpu;
        this.type   = type; // 'normal' | 'heal'

        this.el = document.createElement('div');
        const base = isCpu ? 'cpu-word' : 'player-word';
        const mod  = type === 'heal' ? ' heal-word' : '';
        this.el.className = 'word-el ' + base + mod;
        this.el.textContent = text;
        this.el.style.left = x + 'px';
        this.el.style.top  = this.y + 'px';
        fieldEl.appendChild(this.el);
    }

    move(dy) {
        if (!this.active) return;
        this.y += dy;
        this.el.style.top = this.y + 'px';
    }

    highlight(prefix) {
        if (!this.active) return;
        if (prefix && this.text.startsWith(prefix)) {
            this.el.classList.add('active-word');
            this.el.innerHTML =
                `<span class="typed-part">${this.text.slice(0, prefix.length)}</span>` +
                this.text.slice(prefix.length);
        } else {
            this.el.classList.remove('active-word');
            this.el.textContent = this.text;
        }
    }

    pop(animClass) {
        if (!this.active) return;
        this.active = false;
        this.el.classList.add(animClass);
        setTimeout(() => this.el.remove(), 300);
    }

    remove() {
        this.active = false;
        this.el.remove();
    }

    below(h) { return this.y > h; }
}

// ── Game ─────────────────────────────────────────────────────────────
class Game {
    constructor(diff) {
        this.cfg         = { ...DIFF[diff] };
        this.playerHP    = 100;
        this.cpuHP       = 100;
        this.playerWords = [];
        this.cpuWords    = [];
        this.wordsTyped  = 0;
        this.combo       = 0;
        this.running     = true;
        this.startTime   = Date.now();
        this._timers     = [];
        this._spawnCount = 0;

        this.playerField = document.getElementById('player-field');
        this.cpuField    = document.getElementById('cpu-field');
        this.input       = document.getElementById('word-input');
        this.comboHud    = document.getElementById('combo-hud');

        this._resetUI();
        this.input.value = '';
        this.input.focus();

        this._onInput = () => this._handleInput();
        this._onBlur  = () => { if (this.running) setTimeout(() => this.input.focus(), 0); };
        this.input.addEventListener('input',   this._onInput);
        this.input.addEventListener('blur',    this._onBlur);
        this.input.addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });

        this._spawnPlayer();
        this._spawnCpu();

        this._spawnTimer = setInterval(() => {
            if (!this.running) return;
            if (this.playerWords.length < this.cfg.max) this._spawnPlayer();
            if (this.cpuWords.length    < this.cfg.max) this._spawnCpu();
        }, this.cfg.spawn);

        // Speed escalation
        this._escalate = setInterval(() => {
            if (!this.running) return;
            this.cfg.speed *= SPEED_FACTOR;
            this._showBanner('⚡ SPEED UP!', '#ffd700');
        }, SPEED_INTERVAL * 1000);

        this._lastTs = performance.now();
        this._raf = requestAnimationFrame(ts => this._loop(ts));
    }

    // ── UI ──
    _resetUI() {
        document.querySelectorAll('.word-el').forEach(el => el.remove());
        document.querySelectorAll('.float-txt').forEach(el => el.remove());
        document.getElementById('player-field').classList.remove('danger');
        document.getElementById('cpu-field').classList.remove('danger');
        this._setHP('player', 100);
        this._setHP('cpu', 100);
        document.getElementById('timer').textContent = '0:00';
        this.comboHud.textContent = '';
        this.comboHud.className = 'combo-hud';
    }

    _randX(field, margin = 90) {
        const w = field.clientWidth - margin - 10;
        return 10 + Math.random() * Math.max(w, 10);
    }

    _randWord() {
        return WORDS[Math.floor(Math.random() * WORDS.length)];
    }

    // ── Spawn ──
    _spawnPlayer() {
        this._spawnCount++;
        const isHeal = (this._spawnCount % HEAL_INTERVAL === 0);
        const word = new WordEl(
            this._randWord(),
            this._randX(this.playerField),
            this.playerField,
            false,
            isHeal ? 'heal' : 'normal'
        );
        this.playerWords.push(word);
    }

    _spawnCpu() {
        const word = new WordEl(this._randWord(), this._randX(this.cpuField), this.cpuField, true);
        this.cpuWords.push(word);

        const [lo, hi] = this.cfg.cpu;
        const delay = lo + Math.random() * (hi - lo);
        const t = setTimeout(() => {
            if (!word.active || !this.running) return;
            const idx = this.cpuWords.indexOf(word);
            if (idx !== -1) {
                this.cpuWords.splice(idx, 1);
                word.pop('fading');
                this._flash('cpu', 'success');
            }
        }, delay);
        this._timers.push(t);
    }

    // ── Input ──
    _handleInput() {
        const typed = this.input.value.toLowerCase();
        this.playerWords.forEach(w => w.highlight(typed));

        const idx = this.playerWords.findIndex(w => w.text === typed);
        if (idx === -1) return;

        const word = this.playerWords[idx];
        this.playerWords.splice(idx, 1);
        word.pop('popping');
        this.input.value = '';
        this.wordsTyped++;
        this.playerWords.forEach(w => w.highlight(''));
        this._hitFlash();

        if (word.type === 'heal') {
            const heal = 15;
            this.playerHP = Math.min(100, this.playerHP + heal);
            this._setHP('player', this.playerHP);
            this._floatText(this.playerField, `+${heal} HP`, '#ffd700', true);
            if (this.playerHP > 30) this.playerField.classList.remove('danger');
        }

        this.combo++;
        this._updateCombo();
    }

    // ── Combo ──
    _updateCombo() {
        if (this.combo < 3) {
            this.comboHud.textContent = '';
            this.comboHud.className = 'combo-hud';
            return;
        }
        const level = this.combo >= 8 ? 3 : this.combo >= 5 ? 2 : 1;
        const labels = ['', '', '', 'x2 COMBO', 'x2 COMBO', 'x3 COMBO',
                        'x3 COMBO', 'x3 COMBO', 'MAX COMBO'];
        const label = this.combo >= 8 ? `🔥 ${this.combo} COMBO` : labels[this.combo] || `🔥 ${this.combo} COMBO`;
        this.comboHud.textContent = label;
        this.comboHud.className = `combo-hud lv${level}`;
    }

    _breakCombo() {
        if (this.combo >= 3) {
            this._floatText(this.playerField, 'COMBO BREAK', '#ff6b35', false);
        }
        this.combo = 0;
        this.comboHud.textContent = '';
        this.comboHud.className = 'combo-hud';
    }

    // ── Loop ──
    _loop(ts) {
        if (!this.running) return;
        const dt = Math.min((ts - this._lastTs) / 1000, 0.1);
        this._lastTs = ts;
        const dy = this.cfg.speed * dt;
        const ph = this.playerField.clientHeight;
        const ch = this.cpuField.clientHeight;

        for (let i = this.playerWords.length - 1; i >= 0; i--) {
            const w = this.playerWords[i];
            w.move(dy);
            if (w.below(ph)) {
                this.playerWords.splice(i, 1);
                w.remove();
                this._breakCombo();
                this._damage('player', 20);
            }
        }

        for (let i = this.cpuWords.length - 1; i >= 0; i--) {
            const w = this.cpuWords[i];
            w.move(dy);
            if (w.below(ch)) {
                this.cpuWords.splice(i, 1);
                w.remove();
                this._damage('cpu', 20);
            }
        }

        const sec = Math.floor((Date.now() - this.startTime) / 1000);
        document.getElementById('timer').textContent =
            `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

        this._raf = requestAnimationFrame(ts => this._loop(ts));
    }

    // ── Damage / HP ──
    _damage(who, amount) {
        this._flash(who, 'damage');
        if (who === 'player') {
            this.playerHP = Math.max(0, this.playerHP - amount);
            this._setHP('player', this.playerHP);
            this._floatText(this.playerField, `-${amount}`, '#ff4040', false);
            if (this.playerHP <= 30) this.playerField.classList.add('danger');
            if (this.playerHP === 0) this._end('cpu');
        } else {
            this.cpuHP = Math.max(0, this.cpuHP - amount);
            this._setHP('cpu', this.cpuHP);
            if (this.cpuHP <= 30) this.cpuField.classList.add('danger');
            if (this.cpuHP === 0) this._end('player');
        }
    }

    _setHP(who, val) {
        const bar = document.getElementById(who === 'player' ? 'player-hp-bar' : 'cpu-hp-bar');
        const num = document.getElementById(who === 'player' ? 'player-hp-num' : 'cpu-hp-num');
        bar.style.width = val + '%';
        num.textContent = val;
        bar.style.backgroundColor =
            val > 60 ? '#00ff9d' :
            val > 30 ? '#ffaa00' :
                       '#ff4040';
    }

    // ── Effects ──
    _flash(who, type) {
        const el = document.getElementById(who === 'player' ? 'player-flash' : 'cpu-flash');
        el.className = 'field-flash ' + type;
        clearTimeout(el._t);
        el._t = setTimeout(() => { el.className = 'field-flash'; }, 200);
    }

    _hitFlash() {
        this.input.classList.add('hit-flash');
        clearTimeout(this._hitT);
        this._hitT = setTimeout(() => this.input.classList.remove('hit-flash'), 160);
    }

    _floatText(field, text, color, center) {
        const el = document.createElement('div');
        el.className = 'float-txt';
        el.textContent = text;
        el.style.color = color;
        const w = field.clientWidth;
        const h = field.clientHeight;
        el.style.left = (center ? w / 2 - 40 : 20 + Math.random() * (w - 120)) + 'px';
        el.style.top  = (h * 0.3 + Math.random() * h * 0.4) + 'px';
        field.appendChild(el);
        setTimeout(() => el.remove(), 900);
    }

    _showBanner(text, color) {
        const el = document.createElement('div');
        el.className = 'banner-notif';
        el.textContent = text;
        el.style.color = color;
        document.getElementById('game-screen').appendChild(el);
        setTimeout(() => el.remove(), 1500);
    }

    // ── End ──
    _end(winner) {
        this.running = false;
        clearInterval(this._spawnTimer);
        clearInterval(this._escalate);
        this._timers.forEach(clearTimeout);
        cancelAnimationFrame(this._raf);

        const sec = Math.floor((Date.now() - this.startTime) / 1000);
        const isWin = winner === 'player';

        document.getElementById('result-icon').textContent  = isWin ? '🏆' : '💀';
        document.getElementById('result-title').textContent = isWin ? 'YOU WIN!' : 'YOU LOSE';
        document.getElementById('result-title').style.color = isWin ? '#00ff9d' : '#ff4040';
        document.getElementById('stat-words').textContent   = this.wordsTyped;
        document.getElementById('stat-time').textContent    =
            `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

        setTimeout(() => showScreen('result-screen'), 700);
    }

    destroy() {
        this.running = false;
        clearInterval(this._spawnTimer);
        clearInterval(this._escalate);
        this._timers.forEach(clearTimeout);
        cancelAnimationFrame(this._raf);
        this.input.removeEventListener('input', this._onInput);
        this.input.removeEventListener('blur',  this._onBlur);
        document.querySelectorAll('.word-el, .float-txt, .banner-notif').forEach(el => el.remove());
    }
}
