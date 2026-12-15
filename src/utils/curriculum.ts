/** Suggested reading order for prev/next navigation (not publish date). */
export const CURRICULUM_ORDER = [
	// Path A — Foundations
	'how-llms-generate-tokens',
	'tokenization-and-chat-templates',
	'context-windows-and-attention-cost',
	'embeddings-and-similarity-basics',
	// Path B — Inference
	'prefill-vs-decode',
	'kv-cache-and-pagedattention',
	'continuous-batching-and-scheduling',
	'speculative-decoding',
	'quantization-for-serving',
	'serving-stack-vllm-sketch',
	// Path C — Agents & tools
	'react-and-tool-calling-loop',
	'structured-outputs-and-function-schemas',
	'rag-as-retrieval-tool',
	'memory-for-agents',
	'mcp-and-tool-servers',
	'agent-skills-and-workflows',
	'context-engineering-for-agents',
	'multi-agent-patterns-sketch',
	'evaluating-agents',
	// Path D — Radar / misc
	'eval-harnesses-for-llm-apps',
	'prompt-vs-finetune-tradeoffs',
	'guardrails-and-safety-filters-sketch',
] as const;

export type CurriculumId = (typeof CURRICULUM_ORDER)[number];

export function curriculumIndex(id: string): number {
	return CURRICULUM_ORDER.indexOf(id as CurriculumId);
}

export function sortByCurriculum<T extends { id: string; data: { pubDate: Date } }>(posts: T[]): T[] {
	return [...posts].sort((a, b) => {
		const ia = curriculumIndex(a.id);
		const ib = curriculumIndex(b.id);
		if (ia === -1 && ib === -1) return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
		if (ia === -1) return 1;
		if (ib === -1) return -1;
		return ia - ib;
	});
}
