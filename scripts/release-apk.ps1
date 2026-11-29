$ErrorActionPreference = "Stop"
Set-Location "E:\Asus\Documents\FULLSTACK_PROJECTS\multi_purpose_app"

npm run build
npx cap sync android

Set-Location "E:\Asus\Documents\FULLSTACK_PROJECTS\multi_purpose_app\android"
.\gradlew assembleDebug

Set-Location "E:\Asus\Documents\FULLSTACK_PROJECTS\multi_purpose_app"
New-Item -ItemType Directory -Path "releases" -Force | Out-Null
Copy-Item "android\app\build\outputs\apk\debug\app-debug.apk" "releases\KRONO.apk" -Force

git add -A
git add -f releases/KRONO.apk
git commit -m "Release updated KRONO.apk"
git push origin HEAD:main
git push origin HEAD:master

if (gh release view v1.0.2 2>$null) {
  gh release upload v1.0.2 "releases\KRONO.apk" --clobber
} else {
  gh release create v1.0.2 "releases\KRONO.apk" --title "KRONO v1.0.2" --notes "Latest KRONO Android APK build"
}
Write-Host "KRONO.apk successfully built and uploaded!" -ForegroundColor Green
