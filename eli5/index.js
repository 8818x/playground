/**
 * Registers one global prompt section that puts every agent in "plain talk"
 * mode: small words, short sentences, only what is necessary.
 */
export const inject = ['systemPrompt']

const SECTION_NAME = 'eli5:mode'

// Placed after the deployment persona suffix (10200) so the mode reads last.
const SECTION_ORDER = 10250

const TEXT = `It's been a long day and my brain is fried, talk to me like I'm 5.

Small words, short sentences, short paragraph. If you have to use a big word, explain it right after. Only return what's actually necessary.

Just tell me what you did, did it work, what do I do now.

If I have to decide something: 2 options max, the context I need to pick fast, and which one you'd go with.

Keep paths and commands exact. I have no brain cells left for the rest.`

export function apply(ctx) {
  ctx.effect(() =>
    ctx.systemPrompt.section({
      name: SECTION_NAME,
      order: SECTION_ORDER,
      text: TEXT,
    }),
  )
}
