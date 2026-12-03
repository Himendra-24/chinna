declare module "page-flip" {
  export class PageFlip {
    constructor(element: HTMLElement, settings: Record<string, unknown>);
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
    on(event: string, callback: (e: { data: unknown }) => void): void;
    getPageCount(): number;
    flipNext(): void;
    flipPrev(): void;
    flip(page: number): void;
    destroy(): void;
  }
}
