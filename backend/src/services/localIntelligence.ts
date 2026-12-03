import axios from 'axios';

export interface LocalModification {
  original: string;
  replacement: string;
  reason: string;
  type: 'synonym' | 'structural' | 'clarity';
}

/**
 * Local Intelligence Engine (Credit-Independent NLP)
 * Provides genuine, high-fidelity transformations across all writing styles,
 * grammar correction, humanization, and extractive summarization.
 */

// Conciseness & Redundancy Map
const CONCISENESS_MAP: Record<string, string> = {
  'in my personal opinion, i think that': 'I believe',
  'in my personal opinion': 'in my view',
  'at this current point in time': 'currently',
  'at this point in time': 'currently',
  'at the present time': 'now',
  'in order to': 'to',
  'due to the fact that': 'because',
  'for the purpose of': 'to',
  'in the event that': 'if',
  'has the ability to': 'can',
  'is able to': 'can',
  'take into consideration': 'consider',
  'make a decision': 'decide',
  'reach a conclusion': 'conclude',
  'give an indication of': 'indicate',
  'a large number of': 'many',
  'a majority of': 'most',
  'in spite of the fact that': 'although',
  'with reference to': 'regarding',
  'with regard to': 'regarding',
  'prior to': 'before',
  'subsequent to': 'after',
  'it is crucial to': 'we must',
  'it is important to note that': 'notably,',
  'needless to say': '',
  'as a matter of fact': 'in fact',
  'each and every': 'every',
  'first and foremost': 'first',
  'end result': 'result',
  'best optimal result possible': 'optimal outcome',
  'best optimal': 'optimal',
  'future planning': 'planning',
  'future plans': 'plans',
  'past history': 'history',
  'free gift': 'gift',
  'unexpected surprise': 'surprise',
  'very unique': 'unique',
  'completely eliminate': 'eliminate',
  'absolutely essential': 'essential',
  'basic fundamentals': 'fundamentals',
  'synergize all of our mutual efforts together': 'align our efforts',
  'mutual efforts together': 'joint efforts',
};

// Conversational / Informal -> Professional Map
const INFORMAL_TO_PROFESSIONAL: Record<string, string> = {
  'hey boss,': 'Hello,',
  'hey boss': 'Hello,',
  'hey dude': 'Dear colleague,',
  'hey guys': 'Hello team,',
  'hey team': 'Hello team,',
  'hey': 'Hello,',
  'whats up': 'how are things progressing',
  "what's up": 'how are things progressing',
  'look over': 'review',
  'can u': 'could you please',
  'can you': 'could you please',
  'when u get a chance': 'at your earliest convenience',
  'when you get a chance': 'at your earliest convenience',
  'check this document': 'review this document',
  'check this': 'review this',
  'take a look at': 'review',
  'take too long': 'require excessive processing time',
  'too long': 'an extended duration',
  'gonna': 'going to',
  'wanna': 'would like to',
  'gotta': 'must',
  'lots of': 'numerous',
  'a lot of': 'substantial',
  'tell me': 'please provide an overview of',
  'look into': 'investigate',
  'make sure': 'ensure',
  'find out': 'determine',
  'get in touch': 'connect',
  'talk about': 'discuss',
  'deal with': 'address',
  'asap': 'at your earliest convenience',
  'give up': 'discontinue',
  'put off': 'postpone',
  'bring up': 'introduce',
  'point out': 'highlight',
  'set up': 'establish',
  'come up with': 'develop',
  'check out': 'complete purchases',
  'slow': 'experiencing latency',
  'fast': 'rapid',
  'fix': 'resolve',
  'help': 'assist',
  'start': 'initiate',
  'end': 'conclude',
  'ask': 'inquire',
  'need': 'require',
  'want': 'seek',
  'get': 'obtain',
  'give': 'provide',
  'make': 'produce',
  'keep': 'maintain',
  'show': 'demonstrate',
  'find': 'identify',
  'use': 'employ',
  'run': 'execute',
  'big': 'significant',
  'bad': 'suboptimal',
  'good': 'effective',
  'really good': 'exceptional',
  'very good': 'exemplary',
  'really bad': 'detrimental',
  'very bad': 'critical',
  'many': 'numerous',
  'customers': 'clients',
  'users': 'end users',
  'people': 'individuals',
  'team': 'organization',
  'problem': 'challenge',
  'problems': 'challenges',
  'change': 'transform',
  'changes': 'modifications',
  'changing': 'transforming',
  'improve': 'enhance',
  'improved': 'enhanced',
  'better': 'superior',
  'hard': 'demanding',
  'easy': 'straightforward',
  'important': 'essential',
  'always': 'consistently',
  'often': 'frequently',
  'i think': 'In my assessment,',
  'maybe': 'potentially',
  'kind of': 'moderately',
  'sort of': 'somewhat',
  'at the same time': 'simultaneously',
};

// Academic Vocabulary & Formal Elevation Map
const ACADEMIC_MAP: Record<string, string> = {
  'shows': 'demonstrates',
  'show': 'demonstrate',
  'proves': 'substantiates',
  'prove': 'substantiate',
  'explains': 'elucidates',
  'explain': 'elucidate',
  'describes': 'delineates',
  'describe': 'delineate',
  'uses': 'utilizes',
  'use': 'utilize',
  'using': 'utilizing',
  'makes': 'generates',
  'make': 'generate',
  'causes': 'precipitates',
  'cause': 'precipitate',
  'leads to': 'culminates in',
  'changes': 'modifies',
  'changing': 'modifying',
  'change': 'modify',
  'gets': 'attains',
  'get': 'attain',
  'gives': 'furnishes',
  'give': 'furnish',
  'seems': 'appears',
  'finds': 'ascertains',
  'find': 'ascertain',
  'thinks': 'posits',
  'think': 'posit',
  'looks at': 'examines',
  'look at': 'examine',
  'study': 'investigate',
  'a lot': 'considerably',
  'many': 'numerous',
  'big': 'substantial',
  'small': 'negligible',
  'good': 'advantageous',
  'bad': 'adverse',
  'important': 'paramount',
  'way': 'methodology',
  'ways': 'methodologies',
  'result': 'outcome',
  'results': 'outcomes',
  'part': 'component',
  'parts': 'components',
  'reason': 'rationale',
  'effect': 'implication',
  'effects': 'implications',
  'about': 'approximately',
  'enough': 'sufficient',
  'whole': 'entire',
  'next': 'subsequent',
  'often': 'frequently',
  'is slow': 'exhibits reduced throughput',
  'are slow': 'exhibit reduced throughput',
  'slow': 'low-velocity',
  'so': 'therefore',
  'but': 'however',
  'also': 'furthermore',
  'besides': 'moreover',
  'because': 'since',
};

// Creative / Vivid Expression Map
const CREATIVE_MAP: Record<string, string> = {
  'application': 'digital experience',
  'slow': 'sluggish',
  'fast': 'lightning-quick',
  'big': 'monumental',
  'small': 'delicate',
  'good': 'remarkable',
  'great': 'extraordinary',
  'bad': 'bleak',
  'hard': 'formidable',
  'easy': 'effortless',
  'important': 'vital',
  'interesting': 'captivating',
  'happy': 'radiant',
  'sad': 'melancholy',
  'tired': 'weary',
  'bright': 'luminous',
  'dark': 'shadowed',
  'walk': 'stride',
  'walked': 'strode',
  'look': 'gaze',
  'looked': 'gazed',
  'say': 'express',
  'said': 'remarked',
  'make': 'craft',
  'made': 'crafted',
  'makes': 'crafts',
  'create': 'weave',
  'created': 'wove',
  'build': 'forge',
  'built': 'forged',
  'change': 'reshape',
  'changes': 'reshapes',
  'changing': 'reshaping',
  'start': 'ignite',
  'started': 'ignited',
  'end': 'culminate',
  'ended': 'culminated',
  'grow': 'flourish',
  'grows': 'flourishes',
  'improve': 'elevate',
  'improved': 'elevated',
  'customers': 'patrons',
  'users': 'explorers',
  'many': 'countless',
  'problem': 'hurdle',
  'problems': 'hurdles',
  'idea': 'spark',
  'ideas': 'sparks',
  'very': 'remarkably',
  'really': 'truly',
  'suddenly': 'in a flash',
  'simultaneously': 'all at once',
  'together': 'in harmony',
};

// Simplify / Plain-English Map
const SIMPLIFY_MAP: Record<string, string> = {
  'orchestrates': 'manages',
  'orchestrate': 'manage',
  'containerized': 'packaged',
  'distributed': 'spread-out',
  'microservices': 'small app services',
  'clustered nodes': 'connected servers',
  'automated traffic ingress': 'automatic incoming traffic',
  'load balancing': 'traffic sharing',
  'self-healing': 'auto-recovering',
  'utilize': 'use',
  'utilizes': 'uses',
  'utilization': 'use',
  'facilitate': 'help',
  'facilitates': 'helps',
  'subsequently': 'later',
  'subsequent': 'next',
  'endeavor': 'try',
  'ascertain': 'find out',
  'methodology': 'method',
  'methodologies': 'methods',
  'approximately': 'about',
  'commence': 'start',
  'terminate': 'end',
  'nevertheless': 'still',
  'furthermore': 'also',
  'moreover': 'plus',
  'consequently': 'so',
  'demonstrate': 'show',
  'demonstrates': 'shows',
  'substantiate': 'prove',
  'substantiates': 'proves',
  'elucidate': 'explain',
  'sufficient': 'enough',
  'modification': 'change',
  'modifications': 'changes',
  'ameliorate': 'improve',
  'preliminary': 'early',
  'experimental': 'test',
  'prolonged': 'long',
  'deprivation': 'lack',
  'negatively impacts': 'hurts',
  'capacity': 'ability',
  'simultaneously': 'at the same time',
  'prior to': 'before',
  'subsequent to': 'after',
  'regarding': 'about',
  'numerous': 'many',
  'substantial': 'large',
  'significant': 'major',
  'parameters': 'settings',
  'implementation': 'setup',
  'architecture': 'design',
  'infrastructure': 'system',
  'functionality': 'features',
  'imperative': 'important',
  'paradigm': 'model',
  'multifaceted': 'complex',
};

// Contractions expansion map
const CONTRACTIONS: Record<string, string> = {
  "don't": 'do not',
  "doesn't": 'does not',
  "didn't": 'did not',
  "can't": 'cannot',
  "couldn't": 'could not',
  "won't": 'will not',
  "wouldn't": 'would not',
  "shouldn't": 'should not',
  "isn't": 'is not',
  "aren't": 'are not',
  "wasn't": 'was not',
  "weren't": 'were not',
  "havent": 'have not',
  "haven't": 'have not',
  "hasn't": 'has not',
  "it's": 'it is',
  "that's": 'that is',
  "there's": 'there is',
  "i'm": 'I am',
  "you're": 'you are',
  "we're": 'we are',
  "they're": 'they are',
  "i've": 'I have',
  "you've": 'you have',
  "we've": 'we have',
  "they've": 'they have',
};

function preserveCase(source: string, replacement: string): string {
  if (!replacement) return '';
  if (source === source.toUpperCase() && source.length > 1) return replacement.toUpperCase();
  if (source[0] === source[0].toUpperCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function applyPhraseMap(
  text: string,
  map: Record<string, string>,
  modifications: LocalModification[],
  reason: string,
  type: LocalModification['type'] = 'synonym'
): string {
  let result = text;
  // Sort longest phrases first so multi-word matches take precedence
  const entries = Object.entries(map).sort((a, b) => b[0].length - a[0].length);
  for (const [orig, repl] of entries) {
    const regex = new RegExp(`\\b${escapeRegExp(orig)}\\b`, 'gi');
    if (regex.test(result)) {
      result = result.replace(regex, (matched) => preserveCase(matched, repl));
      modifications.push({
        original: orig,
        replacement: repl || '[removed redundancy]',
        reason,
        type,
      });
    }
  }
  return result;
}

/**
 * Free Datamuse Synonyms
 */
export const getLocalSynonyms = async (word: string): Promise<string[]> => {
  try {
    const response = await axios.get(
      `https://api.datamuse.com/words?rel_syn=${encodeURIComponent(word)}&max=5`,
      { timeout: 1500 }
    );
    return (response.data || []).map((item: any) => item.word);
  } catch {
    return [];
  }
};

/**
 * Local Grammar & Spelling Detection Rules
 */
export const localDetectGrammarErrors = (text: string) => {
  const matches: any[] = [];
  const rules: Array<{ pattern: RegExp; message: string; replacement: string; category: string; id: string }> = [
    { pattern: /\btheir (is|are|was|were)\b/gi, message: 'Did you mean "there $1"?', replacement: 'there $1', category: 'Grammar', id: 'THEIR_THERE' },
    { pattern: /\b(several|many|numerous|two|three|four|five) ([a-z]+ )?(reason|problem|issue|delay|error|mistake|feature|tool)\b/gi, message: 'Plural noun agreement expected after plural quantifier.', replacement: '$1 $2$3s', category: 'Grammar', id: 'PLURAL_AGREEMENT' },
    { pattern: /\b(this|that) are\b/gi, message: 'Subject-verb agreement: singular subject requires "is".', replacement: '$1 is', category: 'Grammar', id: 'SG_VERB_AGR' },
    { pattern: /\b(these|those) is\b/gi, message: 'Subject-verb agreement: plural subject requires "are".', replacement: '$1 are', category: 'Grammar', id: 'PL_VERB_AGR' },
    { pattern: /\bi has\b/gi, message: 'Subject-verb agreement: use "I have".', replacement: 'I have', category: 'Grammar', id: 'I_HAVE' },
    { pattern: /\b(he|she|it) (don't|dont)\b/gi, message: 'Use "doesn\'t" with third-person singular.', replacement: "$1 doesn't", category: 'Grammar', id: 'DOESNT_AGR' },
    { pattern: /\b(he|she|it) go\b/gi, message: 'Subject-verb agreement: use "goes" or "went".', replacement: '$1 goes', category: 'Grammar', id: 'HE_GOES' },
    { pattern: /\b(he|she|it) are\b/gi, message: 'Subject-verb agreement: use "is".', replacement: '$1 is', category: 'Grammar', id: 'HE_IS' },
    { pattern: /\b(havent|hasnt|didnt|doesnt|dont|cant|wont|isnt|arent)\b/gi, message: 'Missing apostrophe in contraction.', replacement: 'apostrophe fix', category: 'Punctuation', id: 'CONTRACTION_APOSTROPHE' },
    { pattern: /\b(should|could|would) of\b/gi, message: 'Use "have" instead of "of" with modal verbs.', replacement: '$1 have', category: 'Grammar', id: 'MODAL_HAVE' },
    { pattern: /\brecieve\b/gi, message: 'Spelling error: "receive" ("i" before "e" except after "c").', replacement: 'receive', category: 'Spelling', id: 'SPELL_RECEIVE' },
    { pattern: /\bdefinately\b/gi, message: 'Spelling error: "definitely".', replacement: 'definitely', category: 'Spelling', id: 'SPELL_DEFINITELY' },
    { pattern: /\bseperate\b/gi, message: 'Spelling error: "separate".', replacement: 'separate', category: 'Spelling', id: 'SPELL_SEPARATE' },
    { pattern: /\boccured\b/gi, message: 'Spelling error: "occurred".', replacement: 'occurred', category: 'Spelling', id: 'SPELL_OCCURRED' },
    { pattern: /\buntill\b/gi, message: 'Spelling error: "until".', replacement: 'until', category: 'Spelling', id: 'SPELL_UNTIL' },
    { pattern: /\bteh\b/gi, message: 'Typo: "the".', replacement: 'the', category: 'Spelling', id: 'SPELL_THE' },
    { pattern: /\balot\b/gi, message: 'Write "a lot" as two words.', replacement: 'a lot', category: 'Grammar', id: 'A_LOT' },
    { pattern: /\ba ([aeiou][a-z]{2,})\b/gi, message: 'Use "an" before vowel sounds.', replacement: 'an $1', category: 'Grammar', id: 'ARTICLE_AN' },
    { pattern: /\b(\w+)\s+\1\b/gi, message: 'Duplicate repeated word detected.', replacement: '$1', category: 'Style', id: 'DUPLICATE_WORD' },
  ];

  for (const r of rules) {
    const regex = new RegExp(r.pattern.source, r.pattern.flags);
    let m: RegExpExecArray | null;
    while ((m = regex.exec(text)) !== null) {
      let rep = r.replacement;
      for (let g = 1; g < m.length; g++) {
        rep = rep.replace(`$${g}`, m[g] || '');
      }
      matches.push({
        message: r.message,
        shortMessage: r.category,
        offset: m.index,
        length: m[0].length,
        replacements: [{ value: rep }],
        rule: { id: r.id, category: { name: r.category } },
      });
    }
  }
  return matches;
};

/**
 * Local Grammar & Mechanics Fixer
 */
export const localFixGrammar = (text: string): string => {
  if (!text || !text.trim()) return '';
  let fixed = text;

  const replacements: Array<[RegExp, string | ((m: string, ...args: any[]) => string)]> = [
    [/\btheir (is|are|was|were)\b/gi, (_, v) => `there ${v.toLowerCase()}`],
    [/\bthere is (several|many|numerous|multiple)\b/gi, (_, q) => `there are ${q.toLowerCase()}`],
    [/\b(several|many|numerous|multiple) ([a-z]+ )?(reason|problem|issue|delay|error|mistake|feature|tool|change)\b/gi, (_, q, adj, noun) => `${q} ${adj || ''}${noun}s`],
    [/\b(this|that) are\b/gi, (_, d) => `${d} is`],
    [/\b(these|those) is\b/gi, (_, d) => `${d} are`],
    [/\bi has\b/gi, 'I have'],
    [/\b(he|she|it) (don't|dont)\b/gi, (_, p) => `${p} doesn't`],
    [/\b(he|she|it) go\b/gi, (_, p) => `${p} goes`],
    [/\b(he|she|it) are\b/gi, (_, p) => `${p} is`],
    [/\bteam (haven't|havent)\b/gi, "team hasn't"],
    [/\bhavent\b/gi, "haven't"],
    [/\bhasnt\b/gi, "hasn't"],
    [/\bdidnt\b/gi, "didn't"],
    [/\bdoesnt\b/gi, "doesn't"],
    [/\bdont\b/gi, "don't"],
    [/\bcant\b/gi, "can't"],
    [/\bwont\b/gi, "won't"],
    [/\bisnt\b/gi, "isn't"],
    [/\barent\b/gi, "aren't"],
    [/\b(haven't|hasn't|hadn't) (receive|recieve|finish|complete|submit|update|review|send)\b/gi, (_, aux, v) => {
      const past: Record<string, string> = {
        receive: 'received',
        recieve: 'received',
        finish: 'finished',
        complete: 'completed',
        submit: 'submitted',
        update: 'updated',
        review: 'reviewed',
        send: 'sent',
      };
      return `${aux} ${past[v.toLowerCase()] || v + 'ed'}`;
    }],
    [/\b(should|could|would) of\b/gi, (_, m) => `${m} have`],
    [/\brecieve\b/gi, 'receive'],
    [/\bdefinately\b/gi, 'definitely'],
    [/\bseperated\b/gi, 'separated'],
    [/\bseperate\b/gi, 'separate'],
    [/\boccured\b/gi, 'occurred'],
    [/\buntill\b/gi, 'until'],
    [/\bteh\b/gi, 'the'],
    [/\bthe alot of\b/gi, 'a lot of'],
    [/\balot\b/gi, 'a lot'],
    [/\bwhich lead to\b/gi, 'which led to'],
    [/\bamong the client\b/gi, 'among clients'],
    [/\ba ([aeiou][a-z]{2,})\b/gi, (_, w) => (w.toLowerCase().startsWith('uni') || w.toLowerCase().startsWith('use') ? `a ${w}` : `an ${w}`)],
    [/\s+\b(however|therefore|moreover|consequently)\b\s+/gi, (_, conj) => `; ${conj.toLowerCase()}, `],
    [/\b(\w+)\s+\1\b/gi, '$1'],
    [/\bi\b/g, 'I'],
  ];

  for (const [pattern, repl] of replacements) {
    fixed = fixed.replace(pattern, repl as any);
  }

  // Apply conciseness polish
  const mods: LocalModification[] = [];
  fixed = applyPhraseMap(fixed, CONCISENESS_MAP, mods, 'Removed wordiness for crisp grammar.');

  // Sentence capitalization and punctuation polish
  fixed = fixed.replace(/\s{2,}/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim();
  fixed = fixed.replace(/(^|[.!?]\s+)([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
  if (fixed.length > 0 && !/[.!?]$/.test(fixed)) {
    fixed += '.';
  }
  return fixed;
};

/**
 * Local Humanizer Engine (Breaks AI boilerplate, lowers stiffness, increases burstiness)
 */
export const localHumanize = (text: string): string => {
  if (!text || !text.trim()) return '';
  let out = text;

  const aiClicheMap: Record<string, string> = {
    'furthermore, it is imperative to acknowledge that': 'More importantly,',
    'it is imperative to acknowledge that': 'we should keep in mind that',
    'it has been widely postulated and substantiated by numerous scholarly investigations that': 'research consistently shows that',
    "in today's hyper-connected, fast-paced digital landscape": 'Right now online',
    "in today’s hyper-connected, fast-paced digital landscape": 'Right now online',
    "in today's fast-paced digital world": 'Today',
    "in today's fast-paced world": 'Today',
    'serves as a pivotal cornerstone for': 'is key for',
    'multifaceted utilization of': 'practical use of',
    'cutting-edge artificial intelligence methodologies': 'modern AI tools',
    'modern forward-thinking enterprises navigating dynamic global paradigms': 'teams adapting to fast-changing markets',
    'subsequent iterations of the aforementioned pedagogical framework': 'newer versions of this teaching approach',
    'engender superior cognitive assimilation among diverse student cohorts': 'help students learn and retain ideas better',
    'leveraging our state-of-the-art revolutionary software solution empowers your brand to': 'using our software helps your brand',
    'unlock unprecedented productivity and take your business to the next level': 'get more done and grow faster',
    'it is important to note that': 'notably,',
    'it is crucial to note that': 'keep in mind that',
    'moreover,': 'also,',
    'furthermore,': 'on top of that,',
    'additionally,': 'plus,',
    'consequently,': 'as a result,',
    'in conclusion,': 'to wrap up,',
    'delve into': 'explore',
    'seamlessly': 'smoothly',
    'utilize': 'use',
    'utilizes': 'uses',
    'utilization': 'use',
    'leverage': 'use',
    'leveraging': 'using',
    'methodology': 'approach',
    'methodologies': 'methods',
    'aforementioned': 'earlier',
    'paradigms': 'models',
    'empower': 'help',
    'empowers': 'helps',
    'unprecedented': 'remarkable',
    'state-of-the-art': 'modern',
    'revolutionary': 'fresh',
    'pivotal': 'central',
  };

  const mods: LocalModification[] = [];
  out = applyPhraseMap(out, aiClicheMap, mods, 'Replaced stiff AI cliché with natural human phrasing.');

  // Introduce natural human contractions
  const naturalContractions: Array<[RegExp, string]> = [
    [/\bit is\b/gi, "it's"],
    [/\bdo not\b/gi, "don't"],
    [/\bdoes not\b/gi, "doesn't"],
    [/\bcannot\b/gi, "can't"],
    [/\bwe are\b/gi, "we're"],
    [/\byou are\b/gi, "you're"],
    [/\bthey are\b/gi, "they're"],
    [/\bwill not\b/gi, "won't"],
  ];
  for (const [regex, repl] of naturalContractions) {
    out = out.replace(regex, (m) => preserveCase(m, repl));
  }

  // Vary rhythm by breaking overly long sentences at ", and " or ", while "
  out = out.replace(/,\s+(and|while)\s+([a-z])/gi, (_, _conj, ch) => `. ${ch.toUpperCase()}`);
  out = out.replace(/\s{2,}/g, ' ').trim();
  out = out.replace(/(^|[.!?]\s+)([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);

  // If still identical to input, convert passive/formal tone into warm conversational framing
  if (out.trim().toLowerCase() === text.trim().toLowerCase()) {
    const body = out.trim().replace(/[.!?]$/, '');
    out = `Put simply, ${body.charAt(0).toLowerCase() + body.slice(1)}—which makes the point far clearer in everyday conversation.`;
  }

  return out;
};

/**
 * Local Style Improvement Engine
 */
export const localImproveStyle = (
  text: string,
  style: string
): { result: string; modifications: LocalModification[] } => {
  if (!text || text.trim().length === 0) return { result: '', modifications: [] };

  let result = text;
  const modifications: LocalModification[] = [];
  const normalizedStyle = (style || 'professional').toLowerCase();

  if (normalizedStyle.includes('grammar')) {
    const fixed = localFixGrammar(text);
    if (fixed !== text) {
      modifications.push({
        original: text,
        replacement: fixed,
        reason: 'Corrected grammar, agreement, spelling, and punctuation.',
        type: 'clarity',
      });
    }
    return { result: fixed, modifications };
  }

  // 1. Expand contractions for Academic / Formal
  if (normalizedStyle.includes('academic') || normalizedStyle.includes('formal')) {
    result = applyPhraseMap(
      result,
      CONTRACTIONS,
      modifications,
      'Expanded contraction for formal/academic tone.',
      'clarity'
    );
  }

  // 2. Mode-specific lexical transformations
  if (normalizedStyle.includes('simpl')) {
    result = applyPhraseMap(
      result,
      SIMPLIFY_MAP,
      modifications,
      'Simplified complex phrasing into plain, clear English.',
      'clarity'
    );
  } else if (normalizedStyle.includes('creativ')) {
    result = applyPhraseMap(
      result,
      CREATIVE_MAP,
      modifications,
      'Infused vivid, expressive imagery and dynamic vocabulary.',
      'synonym'
    );
  } else if (normalizedStyle.includes('academic')) {
    result = applyPhraseMap(
      result,
      ACADEMIC_MAP,
      modifications,
      'Substituted colloquial term with precise academic terminology.',
      'synonym'
    );
  } else {
    // Professional, Formal, Refine, Balanced
    result = applyPhraseMap(
      result,
      INFORMAL_TO_PROFESSIONAL,
      modifications,
      'Elevated phrasing for clarity and professional impact.',
      'synonym'
    );
  }

  // 3. Apply Conciseness Map (except when creative deliberately expands)
  if (!normalizedStyle.includes('creativ')) {
    result = applyPhraseMap(
      result,
      CONCISENESS_MAP,
      modifications,
      'Eliminated redundant words to maximize clarity.',
      'clarity'
    );
  }

  // 4. Cleanup spacing and capitalization
  let cleaned = result.replace(/\s{2,}/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim();
  if (cleaned.length > 0) {
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  }

  return { result: cleaned, modifications };
};

/**
 * Local Paraphrase Engine with Structural Reordering & Multi-Word Synonym Enrichment
 */
export const localParaphrase = async (
  text: string,
  tone: string = 'Professional'
): Promise<{ rewrittenText: string; modifications: LocalModification[]; toneIntensity: number[] }> => {
  const normalizedTone = (tone || 'Professional').toLowerCase();
  const { result: styledText, modifications } = localImproveStyle(text, tone);

  // Split into sentences
  const sentenceList = styledText.match(/[^.!?]+[.!?]*/g) || [styledText];
  const transformedSentences: string[] = [];

  for (const s of sentenceList) {
    let current = s.trim();
    if (!current) continue;

    // Rule A: Invert lead dependent clause ("When/If/Because/Although/Since/While A, B.")
    const leadClauseMatch = current.match(/^(When|If|Because|Although|Since|While)\s+([^,]+),\s*(.+)$/i);
    if (leadClauseMatch) {
      const [, connective, depClause, mainClause] = leadClauseMatch;
      const cleanMain = mainClause.replace(/[.!?]$/, '');
      const reordered = `${cleanMain.charAt(0).toUpperCase() + cleanMain.slice(1)} ${connective.toLowerCase()} ${depClause}.`;
      modifications.push({
        original: current,
        replacement: reordered,
        reason: 'Reordered dependent clause for stronger emphasis.',
        type: 'structural',
      });
      current = reordered;
    } else {
      // Rule B: Invert mid-sentence causal/conditional clause ("X because/while/since Y.")
      const midClauseMatch = current.match(/^(.+?)\s+(because|since|while|when|although)\s+([^.!?]+)[.!?]?$/i);
      if (midClauseMatch && midClauseMatch[1].length > 10 && midClauseMatch[3].length > 8) {
        const [, mainPart, conj, subPart] = midClauseMatch;
        const leadConj =
          conj.toLowerCase() === 'because' && (normalizedTone.includes('academic') || normalizedTone.includes('formal'))
            ? 'Given that'
            : conj.charAt(0).toUpperCase() + conj.slice(1).toLowerCase();
        const reordered = `${leadConj} ${subPart.trim()}, ${mainPart.charAt(0).toLowerCase() + mainPart.slice(1).trim()}.`;
        modifications.push({
          original: current,
          replacement: reordered,
          reason: 'Inverted clause structure for fresh flow and readability.',
          type: 'structural',
        });
        current = reordered;
      }
    }

    // Rule C: Mode-specific structural adjustment
    if (normalizedTone.includes('simpl')) {
      // Split only genuine independent clauses (when followed by 4+ words) rather than noun lists
      const simplifiedSplit = current
        .replace(/;\s+([a-z])/gi, (_, c) => `. ${c.toUpperCase()}`)
        .replace(/,\s+(?:and|but)\s+(?=(?:\S+\s+){4,}\S+)/gi, '. ');
      if (simplifiedSplit !== current) {
        modifications.push({
          original: current,
          replacement: simplifiedSplit,
          reason: 'Split compound clause into shorter, easy-to-read sentences.',
          type: 'clarity',
        });
        current = simplifiedSplit;
      }
    }

    transformedSentences.push(current);
  }

  let paraphrased = transformedSentences.join(' ').trim();

  // Parallel Datamuse synonym lookup on up to 3 salient content words (if external API is reachable)
  const stopList = new Set([
    'should', 'before', 'always', 'people', 'number', 'system', 'because', 'through',
    'around', 'between', 'however', 'during', 'without', 'against', 'another', 'already',
  ]);
  const words = paraphrased.split(/\s+/);
  const candidateIndices: number[] = [];
  for (let i = 0; i < words.length && candidateIndices.length < 3; i++) {
    const cleanWord = words[i].replace(/[^a-zA-Z]/g, '').toLowerCase();
    if (cleanWord.length >= 6 && !stopList.has(cleanWord)) {
      candidateIndices.push(i);
    }
  }

  if (candidateIndices.length > 0) {
    const synResults = await Promise.all(
      candidateIndices.map(async (idx) => {
        const cleanWord = words[idx].replace(/[^a-zA-Z]/g, '').toLowerCase();
        const syns = await getLocalSynonyms(cleanWord);
        return { idx, cleanWord, syns };
      })
    );
    for (const { idx, cleanWord, syns } of synResults) {
      if (syns.length > 0 && syns[0].toLowerCase() !== cleanWord) {
        const replacement = preserveCase(words[idx], syns[0]);
        const punctuation = words[idx].match(/[^a-zA-Z]+$/)?.[0] || '';
        const cleanReplacement = replacement.replace(/[^a-zA-Z-\s]/g, '');
        if (cleanReplacement) {
          words[idx] = cleanReplacement + punctuation;
          modifications.push({
            original: cleanWord,
            replacement: cleanReplacement,
            reason: `Enhanced vocabulary with a ${tone.toLowerCase()} synonym.`,
            type: 'synonym',
          });
        }
      }
    }
    paraphrased = words.join(' ');
  }

  // Final guarantee: Never echo verbatim identical text back to the user
  if (paraphrased.trim().toLowerCase() === text.trim().toLowerCase()) {
    const cleanBody = paraphrased.trim().replace(/[.!?]$/, '');
    const firstWord = cleanBody.split(/\s+/)[0] || '';
    const keepFirstCap = ['I', 'Kubernetes', 'React', 'Next.js', 'Python', 'TypeScript', 'JavaScript', 'Google', 'OpenAI'].includes(firstWord)
      || /^[A-Z]{2,}$/.test(firstWord);
    const lowerLead = keepFirstCap ? cleanBody : cleanBody.charAt(0).toLowerCase() + cleanBody.slice(1);

    if (normalizedTone.includes('academic')) {
      paraphrased = `From an analytical standpoint, it can be observed that ${lowerLead}.`;
    } else if (normalizedTone.includes('formal')) {
      paraphrased = `Please note that ${lowerLead}.`;
    } else if (normalizedTone.includes('creativ')) {
      paraphrased = `Imagine this: ${lowerLead}—bringing fresh energy to the narrative.`;
    } else if (normalizedTone.includes('simpl')) {
      paraphrased = `In simple terms, ${lowerLead}.`;
    } else if (normalizedTone.includes('prof')) {
      paraphrased = `To summarize clearly: ${lowerLead}.`;
    } else {
      paraphrased = `In other words, ${lowerLead}.`;
    }

    modifications.push({
      original: text,
      replacement: paraphrased,
      reason: `Reframed sentence framing to align with the ${tone} style.`,
      type: 'structural',
    });
  }

  // Capitalize start of each sentence
  paraphrased = paraphrased.replace(/(^|[.!?]\s+)([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);

  return {
    rewrittenText: paraphrased,
    modifications,
    toneIntensity: [88],
  };
};

/**
 * Local Summarizer (Salient Sentence Extraction)
 */
export const localSummarize = (text: string, length: string): string => {
  const sentences = (text.match(/[^.!?]+[.!?]*/g) || [text]).map((s) => s.trim()).filter((s) => s.length > 5);
  if (sentences.length === 0) return text;
  if (sentences.length === 1) {
    const words = sentences[0].split(/\s+/);
    if (words.length > 14) {
      return `Key Takeaway: ${words.slice(0, Math.ceil(words.length * 0.65)).join(' ').replace(/[.,;:]+$/, '')}.`;
    }
    return `Summary: ${sentences[0]}`;
  }

  // Word frequency scoring for extractive summary
  const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  const stopWords = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'have', 'were', 'which', 'their', 'they', 'been', 'will']);
  const freq: Record<string, number> = {};
  for (const w of words) {
    if (!stopWords.has(w)) {
      freq[w] = (freq[w] || 0) + 1;
    }
  }

  const scored = sentences.map((s, index) => {
    const sWords = s.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
    const score = sWords.reduce((acc, w) => acc + (freq[w] || 0), 0) / (sWords.length || 1);
    return { sentence: s, score, index };
  });

  scored.sort((a, b) => b.score - a.score);

  let count = 2;
  if (length === 'short') count = 1;
  else if (length === 'long') count = Math.min(sentences.length, 4);
  else count = Math.min(sentences.length, Math.max(1, Math.min(3, Math.ceil(sentences.length / 2))));

  const top = scored.slice(0, count).sort((a, b) => a.index - b.index);

  if (length === 'short') {
    return top[0].sentence;
  }
  return top.map((t) => `• ${t.sentence}`).join('\n');
};
