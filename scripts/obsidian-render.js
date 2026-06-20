const NOTE_ROOT = '/knowledge/japanese/';

function noteUrl(target, currentFile) {
  const [file, heading] = target.split('#');
  const resolvedFile = file || currentFile;
  const path = `${NOTE_ROOT}${encodeURIComponent(resolvedFile)}.html`;
  return heading ? `${path}#${encodeURIComponent(heading)}` : path;
}

hexo.extend.filter.register('before_post_render', (data) => {
  if (!data.source || !data.source.startsWith('knowledge/japanese/')) return data;
  if (data.__obsidianRendered) return data;
  data.__obsidianRendered = true;
  const currentFile = data.source.split('/').pop().replace(/\.md$/, '');
  const protectedCode = [];
  const protect = (value) => {
    const token = `OBSIDIAN_CODE_${protectedCode.length}_TOKEN`;
    protectedCode.push(value);
    return token;
  };

  data.content = data.content
    .replace(/```[\s\S]*?```/g, protect)
    .replace(/`[^`\n]+`/g, protect)
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_, target, label) => `[${label}](${noteUrl(target, currentFile)})`)
    .replace(/\[\[([^\]]+)\]\]/g, (_, target) => {
      const label = target.split('#').pop();
      return `[${label}](${noteUrl(target, currentFile)})`;
    })
    .replace(/==([^=\n]+)==/g, '<mark>$1</mark>')
    .replace(/(?<!~)~(?!~)/g, '\\~')
    .replace(/^> \[!(\w+)\](?:\s+(.+))?$/gm, (_, type, title) => {
      const label = title || ({ info: '说明', tip: '重点句型', note: '用法说明', example: '例句与摘录', seealso: '相关笔记' }[type] || type);
      return `> <span class="callout-title callout-${type}">${label}</span>`;
    })
    .replace(/OBSIDIAN_CODE_(\d+)_TOKEN/g, (_, index) => protectedCode[Number(index)]);

  return data;
});
