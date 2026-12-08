// Drink illustrations used when a drink has no photo, or its (externally
// hosted) photo fails to load. Inline SVG data URIs, so they never make a
// network request of their own.

const BG = '#fff3e0'
const LINE = '#ff8c42'

// Glass outline and the liquid inside it, on a 100x100 canvas.
const GLASSES = {
    coupe: {
        glass: '<path d="M28 32 Q50 62 72 32 Z"/><line x1="50" y1="47" x2="50" y2="76"/><line x1="38" y1="78" x2="62" y2="78"/>',
        liquid: '<path d="M31 35 Q50 59 69 35 Z"/>',
    },
    martini: {
        glass: '<path d="M28 30 L72 30 L50 56 Z"/><line x1="50" y1="56" x2="50" y2="76"/><line x1="38" y1="78" x2="62" y2="78"/>',
        liquid: '<path d="M33 34 L67 34 L50 53 Z"/>',
    },
    flute: {
        glass: '<path d="M42 20 L58 20 L56 54 Q50 58 44 54 Z"/><line x1="50" y1="57" x2="50" y2="76"/><line x1="40" y1="78" x2="60" y2="78"/>',
        liquid: '<path d="M43 30 L57 30 L55.5 53 Q50 56 44.5 53 Z"/>',
    },
    wine: {
        glass: '<path d="M34 22 L66 22 Q68 50 50 56 Q32 50 34 22 Z"/><line x1="50" y1="56" x2="50" y2="76"/><line x1="38" y1="78" x2="62" y2="78"/>',
        liquid: '<path d="M35 34 L65 34 Q65 49 50 53 Q35 49 35 34 Z"/>',
    },
    highball: {
        glass: '<path d="M36 18 L64 18 L62 80 L38 80 Z"/>',
        liquid: '<path d="M37 32 L63 32 L61.5 78 L38.5 78 Z"/>',
    },
    rocks: {
        glass: '<path d="M30 42 L70 42 L67 78 L33 78 Z"/>',
        liquid: '<path d="M31 52 L69 52 L66.5 76 L33.5 76 Z"/><rect x="40" y="55" width="10" height="10" rx="2" fill="#ffffff" fill-opacity="0.6" stroke="none"/>',
    },
    tiki: {
        glass: '<path d="M36 20 L64 20 L66 80 L34 80 Z"/><circle cx="44" cy="40" r="3"/><circle cx="56" cy="40" r="3"/><path d="M42 58 L58 58"/><path d="M45 48 L55 48"/>',
        liquid: '',
    },
    mug: {
        glass: '<path d="M30 30 L62 30 L62 76 L30 76 Z"/><path d="M62 40 Q76 40 76 52 Q76 64 62 64"/>',
        liquid: '<path d="M31 38 L61 38 L61 75 L31 75 Z"/>',
    },
    shot: {
        glass: '<path d="M38 44 L62 44 L59 78 L41 78 Z"/>',
        liquid: '<path d="M39 52 L61 52 L58.5 76 L41.5 76 Z"/>',
    },
}

// First match wins, so more specific words come first.
const GLASS_WORDS = [
    ['tiki', /tiki/],
    ['flute', /flute|champagne glass/],
    ['martini', /martini glass|cocktail glass/],
    ['coupe', /coupe|nick (?:&|and) nora/],
    ['mug', /mug|toddy|irish coffee glass/],
    ['shot', /shot glass|shooter/],
    ['wine', /wine glass|goblet|balloon|hurricane|snifter|copa/],
    ['rocks', /rocks|old fashioned glass|lowball|tumbler/],
    ['highball', /highball|collins|tall glass|julep|pint/],
]

// Liquid colour from the first ingredient that names one.
const COLOR_WORDS = [
    [/blue cura/, '#3aa0ff'],
    [/midori|melon|green chartreuse|crème de menthe|creme de menthe|matcha/, '#7ccf5a'],
    [
        /campari|grenadine|aperol|cherry|cranberry|raspberry|strawberry|tomato|pomegranate|hibiscus|blood orange/,
        '#e0444f',
    ],
    [/coffee|espresso|cola|stout|kahl/, '#5a3726'],
    [/cream|milk|egg|coconut|baileys|advocaat/, '#f5ead8'],
    [/orange|passion|mango|peach|apricot|pineapple|galliano/, '#ffae42'],
    [
        /bourbon|whisk|rye|scotch|cognac|brandy|dark rum|aged rum|demerara|sweet vermouth|amaro/,
        '#c87a2e',
    ],
    [/lime|mint|basil|cucumber/, '#c9e68a'],
    [/lemon|grapefruit|sour/, '#f6e27a'],
]
const DEFAULT_LIQUID = '#ffd27f'

function svgUri(inner) {
    return (
        'data:image/svg+xml;utf8,' +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${BG}"/>${inner}</svg>`,
        )
    )
}

function draw(glassType, liquidColor) {
    const {glass, liquid} = GLASSES[glassType]
    const fill = liquid
        ? `<g fill="${liquidColor}" fill-opacity="0.85" stroke="none">${liquid}</g>`
        : ''
    const tikiFill =
        glassType === 'tiki' ? ` fill="${liquidColor}" fill-opacity="0.35"` : ' fill="none"'
    return svgUri(
        `${fill}<g stroke="${LINE}" stroke-width="3"${tikiFill} stroke-linecap="round" stroke-linejoin="round">${glass}</g>`,
    )
}

export function guessGlass(instructions = '') {
    const text = instructions.toLowerCase()
    const hit = GLASS_WORDS.find(([, re]) => re.test(text))
    return hit ? hit[0] : 'martini'
}

export function guessColor(ingredients = []) {
    for (const {name = ''} of ingredients) {
        const n = name.toLowerCase()
        const hit = COLOR_WORDS.find(([re]) => re.test(n))
        if (hit) return hit[1]
    }
    return DEFAULT_LIQUID
}

// An illustration for this drink: glass from the instructions, colour from the ingredients.
export function drinkIllustration(drink) {
    return draw(guessGlass(drink.instructions), guessColor(drink.ingredients))
}

// Generic fallback, kept for anything without drink details.
export const PLACEHOLDER_IMG = draw('martini', DEFAULT_LIQUID)
