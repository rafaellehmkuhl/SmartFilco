# App do iPhone

Casca [Capacitor](https://capacitorjs.com) em volta da interface da placa.

- `www/index.html` é só um **carregador**: busca a página em `http://<placa>/`
  (padrão `smartfilco.local`), define `SF_BASE` e a escreve. A interface do app é
  sempre a do firmware gravado — mudar a página e gravar a placa já atualiza o app.
- Sem placa, pede o endereço ou abre a cópia embutida (`www/ui.html`, copiada do
  firmware a cada `npm run sync`) para ver o histórico guardado no aparelho.
- A página roda na origem `capacitor://localhost`, que é contexto seguro: o
  microfone das notas de voz funciona aqui, ao contrário do navegador em `http://IP`.
- A placa libera CORS só para `capacitor://localhost` (página e `/sd`).

## Gerar e enviar ao TestFlight

```bash
npm install && npm run sync
cd ios/App
K=~/.appstoreconnect/private_keys/AuthKey_<KEYID>.p8
AUTH="-allowProvisioningUpdates -authenticationKeyPath $K -authenticationKeyID <KEYID> -authenticationKeyIssuerID <ISSUER>"
# suba CURRENT_PROJECT_VERSION no project.pbxproj a cada envio
xcodebuild -project App.xcodeproj -scheme App -configuration Release -destination 'generic/platform=iOS' \
  -archivePath /tmp/sf.xcarchive $AUTH archive
xcodebuild -exportArchive -archivePath /tmp/sf.xcarchive -exportOptionsPlist export.plist \
  -exportPath /tmp/sf-export $AUTH
```

`export.plist`: `method` app-store-connect, `destination` upload, `teamID`,
`signingStyle` automatic.
