class WarningBadge extends HTMLElement {
  #rows = [
    { label: "Aulas 5, 6, 7" },
    { label: "Apoyo Informático" },
    { label: "Servidores" },
    { label: "Laboratorio 1 y 2" },
    { label: "Coordinación<br>Informática Empresarial", multiline: true },
  ];

  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  #buildRows() {
    return this.#rows.map(({ label, multiline }) => /* html */`
      <div class="sign-row">
        <span class="${multiline ? "multiline" : ""}">${label}</span>
        <div class="arrow"></div>
      </div>
    `).join("");
  }

  render() {
    this.setHTMLUnsafe(/* html */`
      <div class="sign-board">
        ${this.#buildRows()}
        <div class="sign-footer">
          <h1 class="ucr-logo-text">UCR</h1>
        </div>
      </div>
    `);
  }
}

customElements.define("warning-badge", WarningBadge);