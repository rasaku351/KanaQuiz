## KanaQuizApp

- 일본어 히라가나/가타카나 퀴즈 앱
- React Native 0.81 기반의 순수 RN 프로젝트(Expo 미사용)
- iOS/Android 지원, 앱 아이콘 교체 완료

### 주요 기능
- 히라가나, 가타카나, 통합 퀴즈 모드
- 문제 수 선택(5/10/20)
- 결과 화면(정답/오답 및 점수)
- 헤더 홈 버튼 UI 개선: iOS(투명/네이티브), Android(흰 배경)

### 요구 사항
- Node.js >= 20
- macOS: Xcode, Android Studio(SDK/AVD), JDK 17(Temurin)

### 설치
```bash
git clone https://github.com/rasaku/KanaQuiz.git
cd KanaQuizApp
npm ci
```

### 실행
- iOS
```bash
npm run ios
# 특정 기기: npx react-native run-ios --simulator "iPhone 17 Pro"
```

- Android
```bash
emulator -list-avds
emulator -avd <AVD_NAME> &
npm run android
```

- Metro(개발 서버)
```bash
npm run start
```

### Android 환경 설정 요약(macOS)
```bash
brew install --cask temurin@17
echo 'export JAVA_HOME=/Library/Java/JavaVirtualMachines/temurin-17.jdk/Contents/Home' >> ~/.zshrc
echo 'export PATH="$JAVA_HOME/bin:$PATH"' >> ~/.zshrc
echo 'export ANDROID_HOME=$HOME/Library/Android/sdk' >> ~/.zshrc
echo 'export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"' >> ~/.zshrc
source ~/.zshrc
echo "sdk.dir=$HOME/Library/Android/sdk" > android/local.properties
```

### 아이콘 변경 메모
- 도구: `@bam.tech/react-native-make`
```bash
npx react-native set-icon --path ./assets/KanaLogo.png --background "#7B47B0"
```
결과: `android/app/src/main/res/mipmap-*`, `ios/KanaQuizApp/Images.xcassets/AppIcon.appiconset/*` 갱신

### 구조
```
KanaQuizApp/
├── src/
│   ├── data/
│   ├── screens/
│   └── styles/
├── android/
├── ios/
├── assets/
├── App.tsx
└── README.md
```

### 트러블슈팅
- SDK location not found → `android/local.properties`에 `sdk.dir` 설정 및 ANDROID_HOME/PATH 확인
- iOS 번들 로딩 실패 → Metro 실행: `npm run start`
