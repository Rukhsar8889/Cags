import React from 'react';
import styles from '@/app/blogs/blogs.module.css'; // Assuming styles are shared or need to be imported

// --- TYPES ---

export type ParagraphBlock = {
  type: 'paragraph';
  text: string;
};

export type HeadingBlock = {
  type: 'heading';
  level: 2 | 3 | 4 | 5 | 6;
  text: string;
};

export type ImageBlock = {
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
};

export type VideoBlock = {
  type: 'video';
  src: string;
  caption?: string;
};

export type ListBlock = {
  type: 'list';
  items: string[];
};

export type ContentBlock = ParagraphBlock | HeadingBlock | ImageBlock | VideoBlock | ListBlock;

// --- HELPER FUNCTION TO RENDER BLOCKS TO HTML STRING ---
export function renderBlockToHtml(block: ContentBlock, index: number): string {
  switch (block.type) {
    case 'heading':
      switch (block.level) {
        case 2: return `<h2 class="${styles.singlepostSecondHeading}">${block.text}</h2>`;
        case 3: return `<h3 class="${styles.singlepostThirdHeading}">${block.text}</h3>`;
        case 4: return `<h4 class="${styles.singlepostFourthHeading}">${block.text}</h4>`;
        case 5: return `<h5 class="${styles.singlepostFifthHeading}">${block.text}</h5>`;
        case 6: return `<h6 class="${styles.singlepostSixthHeading}">${block.text}</h6>`;
        default: return `<h2 class="${styles.singlepostSecondHeading}">${block.text}</h2>`;
      }
    case 'image':
      return `
        <figure class="${styles.singlepostFigure}">
          <img src="${block.src || '/images/placeholder.jpg'}" alt="${block.alt}" class="${styles.singlepostMedia}" />
          ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}
        </figure>
      `;
    case 'video':
      return `
        <figure class="${styles.singlepostFigure}">
          <video controls src="${block.src}" class="${styles.singlepostMedia}" />
          ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}
        </figure>
      `;
    case 'list':
      return `
        <ul class="${styles.singlepostList}">
          ${block.items.map((item, i) => `<li key=${i}>${item}</li>`).join('')}
        </ul>
      `;
    case 'paragraph':
    default:
      // Safety check: ensure block.text exists before rendering
      if (!('text' in block)) return ''; // Or handle as an error/empty paragraph
      return `<p class="${styles.singlepostParagraph}">${block.text}</p>`;
  }
}

// Function to render an array of ContentBlocks to a single HTML string
export function renderContentBlocksToHtml(contentBlocks: ContentBlock[]): string {
  if (!contentBlocks || contentBlocks.length === 0) {
    return '';
  }
  return contentBlocks.map((block, index) => renderBlockToHtml(block, index)).join('');
}