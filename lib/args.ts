/** A function of a topic: how it is called, what it does, and what each parameter means. Text between ` signs is code. */
export type Fn = [call: string, does: string, ...params: [name: string, meaning: string][]];
/** The key is lesson/topic, as for the key terms. `npm run check-code` finds functions and keywords that no topic explains. */
export type Args = Record<string, Fn[] | undefined>;
