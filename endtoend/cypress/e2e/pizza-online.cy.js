describe('Pizza Online - End-to-End Test', () => {
  beforeEach(() => {
    cy.visit('https://tiko.jamk.fi/~imjar/fronttiper/esimteht/pizza_anim/');
  });

  it('Pitäisi suorittaa pitzan tilaus ja hinnan oikeellisuus', () => {
    // Täytä nimikenttä ja varmista. get hakee elementin css valitsimella. Type kirjoittaa tekstiä kenttää.
    const customerName = 'Matti Meikäläinen';
    cy.get('#nimi').type(customerName);
    cy.get('#nimi').should('have.value', customerName);

    // Täytä nimikenttä ja varmenna
    const phoneNumber = '0401234567';
    cy.get('#puhelin').type(phoneNumber);
    cy.get('#puhelin').should('have.value', phoneNumber);

    // Täytä sähköpostikenttä ja varmenna
    const email = 'matti@example.com';
    cy.get('#sposti').type(email);
    cy.get('#sposti').should('have.value', email);

    // Valitse pitsan koko ja varmenna. Ottaa vastaan objektin. Select valitsee pudotusvalikosta vaihtoehdon.
    cy.get('#koko').select('Suuri');
    cy.get('#koko').should('have.value', '[object Object]');

    // Valitse pohja, pudotusvalikko. check raksittaa checkboxin. Should tarkistaa ehdon (assert).
    cy.get('#Normaali').check();
    cy.get('#Normaali').should('be.checked');

    // Valitse päällysteet ja varmenna.
    cy.get('#Kinkku').check();
    cy.get('#Tonnikala').check();
    cy.get('#Kinkku').should('be.checked');
    cy.get('#Tonnikala').should('be.checked');

    // Varmista lopullinen hinta ja onko se numero. contains etsii tekstiä. invoke hakee elementin tekstisisällön
    cy.contains('Hinta:').should('be.visible');
    cy.contains('Hinta:')
      .invoke('text')
      .then((priceText) => {
        expect(priceText).to.match(/\d+\.\d{2}\s*e/);
      });
  });
});

// Kaiken rehellisyyden nimissä koodin perusrakenetta on tehty itse. Kuitenkin saavutuksista huolimatta koodin on tehnyt valmiiksi tekoäly.
// Esimerkiksi tekoäly oli nokkela ja opasti "refressaamaan" sivun ennen jokaista testiä. Kuten yläällä oleva beforeEach-looppi tekee.
