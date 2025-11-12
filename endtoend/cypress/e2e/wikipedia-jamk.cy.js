describe('Wikipedia JAMK - E2E-testi', () => {
  it('Toteuttaa annetun polun', () => {
    // 1) Mene suomenkieliselle Wikipedia-pääsivulle
    cy.visit('https://fi.wikipedia.org');

    // 2) Etsii hakukentän ja kirjoittaa siihen väkisin
    // KORJAUS: Käytetään {force: true} -optiota ohittamaan näkyvyystarkistus,
    // koska Wikipedia piilottaa ja näyttää elementtejä monimutkaisesti.
    cy.get('#searchInput').type('Jamk{enter}', { force: true });

    // 3) Tarkistaa, että olemme oikealla sivulla. Tämä oli kriittinen, piti odottaa sivunlatausta. Kokeiltu eri arvoilla.
    cy.url({ timeout: 10000 }).should(
      'include',
      'Jyv%C3%A4skyl%C3%A4n_ammattikorkeakoulu'
    );

    // 4) Etsii "Kampukset"-otsikon ja rullaa siihen
    cy.get('#Kampukset').scrollIntoView();

    // 5) Tarkistaa, että "Kampukset"-otsikko on näkyvillä
    cy.get('#Kampukset').should('be.visible');

    // 6) Odottaa 5 sekuntia. Tämä oli kriittinen, piti odottaa sivunlatausta. Kokeiltu eri arvoilla.
    cy.wait(5000);

    // 7) Vaihtaa kielen englanniksi
    // KORJAUS: Käytetään {force: true}, koska kielilinkki on piilotetussa valikossa.
    cy.contains('li.interlanguage-link', 'English')
      .find('a')
      .click({ force: true });

    // 8) Tarkistaa, että uusi sivu on oikea
    cy.url({ timeout: 10000 }).should(
      'include',
      'JAMK_University_of_Applied_Sciences'
    );
  });
});

// Kaikella rehellisyydellä, rakensin testiä ensin itse ohjeiden pohjalta. Sitä en kuitenkaan saanut toimimaan ilman tekoälyn apua.
// Kommenteissa korjaus jossa force komennolla saadaan piiloitetut elementit näkymään. Se oli itsellä ongelma,testi kaatui tuhottoman monta kertaa siihen että elementit eivät olleet näkyvillä joita sitten testata.
// Tekoälykin oli ihmeissään kunnes kehityin promptaamisessa sen verran että testi meni viimein läpi. Tekoäly teki myös muita kosmeettisia muutoksia koodiin.
// Haasteena oli myös sivun vaihtaminen englanninkieliseksi. Tässä kokeiltu itse paria ratkaisua jotka eivät toimineet, mutta tekoäly oli fiksumpi.
