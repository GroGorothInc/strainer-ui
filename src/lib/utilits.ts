type ElementOptions = {
  attributes?: Record<string, string>;
  dataset?: Record<string, string>;
  styles?: Partial<CSSStyleDeclaration>;
  textContent?: string;
};

export function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  { attributes = {}, dataset = {}, styles = {}, textContent = '' }: ElementOptions = {},
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);

  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }

  Object.assign(element.dataset, dataset);
  Object.assign(element.style, styles);

  element.textContent = textContent;

  return element;
}
