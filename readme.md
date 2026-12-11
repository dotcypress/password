# password.now.sh

```js
hash = pbkdf2('SHA256 HMAC'
              password: masterPassword,
              salt: tld + username,
              iterations: 10_000 + passwordIndex,
              keySize: 16)
password = hash.map(byte => alphabetRFC1924[byte % alphabetRFC1924.length])
```


Installable PWA with offline support (service worker served from `/sw.js` by `server.js`).
