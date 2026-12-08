/*
 * Hook 1: obejscie wykrywania roota w aplikacji MobileSecLab.
 * Klasa com.mobilesec.lab.RootDetector (prywatny obiekt Kotlina w tym samym
 * pliku co MainActivity, ale kompilowany jako osobna klasa w tym pakiecie)
 * ma metode isDeviceRooted(), ktora w tej wersji aplikacji zawsze zwraca true.
 * Podmieniam implementacje tej metody tak, zeby zawsze zwracala false.
 *
 * Uzycie:
 *   frida -U -f com.mobilesec.lab -l hook1_root_bypass.js
 */

Java.perform(function () {
    var RootDetector = Java.use('com.mobilesec.lab.RootDetector');

    RootDetector.isDeviceRooted.implementation = function () {
        var original = this.isDeviceRooted();
        console.log('[*] isDeviceRooted() oryginalnie zwrocilo: ' + original + ', podmieniam na: false');
        return false;
    };

    console.log('[*] Hook 1 zaladowany: RootDetector.isDeviceRooted() zawsze zwroci false');
});
