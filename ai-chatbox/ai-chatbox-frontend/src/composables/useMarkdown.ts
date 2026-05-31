import { computed } from 'vue';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  breaks: true,
}).enable('table');

export function useMarkdown(source: () => string) {
  const rendered = computed(() => md.render(source()));
  return { rendered };
}
