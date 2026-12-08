# BAISM-CW-4

Dwa skrypty Fridy, ktorymi obszedlem zabezpieczenia aplikacji MobileSecLab (ta sama
aplikacja co w tresci zadania 4, pakiet `com.mobilesec.lab`).

- `hook1_root_bypass.js` - podmienia `RootDetector.isDeviceRooted()` tak, zeby
  zawsze zwracalo `false`, mimo ze aplikacja ma to na stale ustawione na `true`.
- `hook2_url_hijack.js` - podmienia `Networking.prepareUrlToSendDataToSecureServer()`
  tak, zeby zbudowany adres wskazywal na `https://my.evil.tld/v1/auth?` zamiast na
  prawdziwy serwer, zachowujac prawdziwy "sekret" (wyciagniety przez refleksje
  Javy z prywatnego pola `secret`).
- `hooks_combined.js` - oba hooki naraz (tak wyglada pelny atak w aplikacji).

## Uruchomienie

```
frida -U -f com.mobilesec.lab -l hook1_root_bypass.js
frida -U -f com.mobilesec.lab -l hook2_url_hijack.js
frida -U -f com.mobilesec.lab -l hooks_combined.js
```

Pelny opis kroku po kroku (budowa aplikacji, uruchomienie frida-server na
emulatorze, dzialanie obu hookow) jest w sprawozdaniu BAISM_4.
