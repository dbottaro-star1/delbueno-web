/**
 * Sätteri (Astro's Markdown processor) plugin: gives the checkboxes of a Markdown task list ("- [ ] item") an
 * accessible name. They render as disabled <input type="checkbox"> with no label, which accessibility checkers
 * report as a form control without a label. The name is the text of the list item the checkbox belongs to.
 */
import { defineHastPlugin } from 'satteri';

export function taskListLabels() {
  return defineHastPlugin({
    name: 'delbueno-task-list-labels',
    element: {
      filter: ['input'],
      visit(node, ctx) {
        const props = node.properties ?? {};
        if (props.type !== 'checkbox' || props.ariaLabel || props.id) return;
        const item = ctx.parent(node);
        const label = item ? ctx.textContent(item).replace(/\s+/g, ' ').trim() : '';
        if (label) ctx.setProperty(node, 'ariaLabel', label);
      },
    },
  });
}
