# Vibeo

Ruh haline, türe ve süreye göre YouTube video önerileri yapan Android uygulaması (WebView içinde çalışan tek sayfalık web uygulaması).

## Klasörler
- `web/index.html`: Uygulamanın kendisi (HTML/CSS/JS). claude.ai web sürümü de bu dosyadan yayınlanır.
- `app/`: Android kabuğu (WebView, paylaş, günlük hatırlatma bildirimi). `assets/index.html` dosyası `tools/build_assets.py` ile üretilir.
- `store/`: Google Play görselleri, mağaza metinleri ve gizlilik politikası.
- `tools/`: Varlık ve görsel üretme betikleri (Python, Node + Playwright).

## Derleme
GitHub Actions her `main` push'unda imzasız `app-release.aab` ve `app-release-unsigned.apk` üretir (Actions → Build → artifact `vibeo-unsigned`).

Yerelde:
```
python3 tools/build_assets.py
./gradlew :app:bundleRelease :app:assembleRelease
```

## İmzalama (upload anahtarı repoda YOKTUR)
```
jarsigner -keystore vibeo-upload.jks app-release.aab upload
zipalign -p 4 app-release-unsigned.apk aligned.apk
apksigner sign --ks vibeo-upload.jks --ks-key-alias upload --out vibeo.apk aligned.apk
```
`*.jks`, `*.keystore` ve şifreler `.gitignore` ile dışarıda tutulur. Anahtarı kaybetme: Play'de güncelleme yayınlamak için gerekir.

## Sürüm artırma
`app/build.gradle.kts` içinde `versionCode` her Play yüklemesinde bir artmalı.
