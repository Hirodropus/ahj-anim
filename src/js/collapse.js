export class Collapse {
  constructor(container) {
    this.container = container;
    this.isOpen = false;
  }

  create(text) {
    this.button = document.createElement('button');
    this.button.className = 'collapse-toggle';
    this.button.textContent = 'Collapse';

    this.content = document.createElement('div');
    this.content.className = 'collapse-content';
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    this.content.appendChild(paragraph);

    this.container.appendChild(this.button);
    this.container.appendChild(this.content);

    this.button.addEventListener('click', () => this.toggle());

    window.addEventListener('resize', () => {
      if (this.isOpen) {
        this.setHeight();
      }
    });
  }

  setHeight() {
    this.content.style.height = 'auto';
    const height = this.content.scrollHeight;
    this.content.style.height = height + 'px';
  }

  updateButtonText() {
     this.button.textContent = this.isOpen ? 'Collapse' : 'Expand';
  }

  toggle() {
    this.isOpen = !this.isOpen;
    this.updateButtonText();

    if (this.isOpen) {
      this.content.classList.add('open');
      requestAnimationFrame(() => {
        this.setHeight();
        const onTransitionEnd = () => {
          if (this.isOpen) {
            this.content.style.height = 'auto';
          }
          this.content.removeEventListener('transitionend', onTransitionEnd);
        };
        this.content.addEventListener('transitionend', onTransitionEnd);
      });
    } else {
      const currentHeight = this.content.scrollHeight;
      this.content.style.height = currentHeight + 'px';
      requestAnimationFrame(() => {
        this.content.style.height = '0';
        this.content.classList.remove('open');
      });
    }
  }
}
