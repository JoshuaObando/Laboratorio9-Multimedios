class UserCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.setHTMLUnsafe(/* html */`
      <div class="poster">

        <div class="header">
          <span class="tag blue">LA SEDE</span>
          <span class="tag purple">TE ACOMPAÑA!</span>
        </div>

        <div class="mensaje">
          <p>El respeto no se negocia</p>
          <p class="bold">¡Pará ya de acosar!</p>
        </div>

        <div class="Qr">
          <p>Si necesitas ayuda,<br>escanea este QR</p>
          <div class="box-qr"></div>
        </div>

        <div class="personas">
          <div class="persona-wrapper man">
            <img src="img/man-with-thumb-down.jpg" alt="Hombre con pulgar abajo">
          </div>
          <div class="persona-wrapper woman">
            <img src="img/female-office-employee-strict-black-suit-posing-white.jpg" alt="Mujer mostrando rechazo">
          </div>
        </div>

        <div class="footer">
          <img src="img/firma-ucr-ico.png" alt="Logo UCR">
          <img src="img/firma-ucr-ico.png" alt="Logo UCR">
        </div>

      </div>
    `);
  }
}

customElements.define("user-card", UserCard);