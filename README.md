# 다국어 문의기관 안내 플랫폼

이 프로젝트는 React, Vite, Tailwind 기반의 단일 페이지 웹앱 프로토타입입니다. 외부 API 없이 로컬 기관 데이터와 내부 추천 기준으로 작동합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

개발 서버는 네트워크 접근을 위해 `0.0.0.0`으로 실행됩니다.

- 현재 PC에서 확인: `http://127.0.0.1:5173`
- 같은 네트워크의 다른 기기에서 확인: `http://<PC의 IPv4 주소>:5173`

PC의 IPv4 주소는 Windows 터미널에서 아래 명령으로 확인할 수 있습니다.

```bash
ipconfig
```

중요:

- `localhost`와 `127.0.0.1`은 현재 PC에서만 접속할 수 있습니다.
- 휴대폰에서 접속하려면 PC와 휴대폰이 같은 와이파이에 연결되어 있어야 합니다.
- 휴대폰이 LTE/5G 상태이면 `192.168.x.x`, `10.x.x.x` 같은 로컬 네트워크 주소에는 접속할 수 없습니다.
- 같은 와이파이인데도 접속이 안 되면 Windows 방화벽에서 Node.js 또는 Vite 서버 접근을 허용해야 할 수 있습니다.
- 공공 와이파이나 학교/기관 와이파이는 기기 간 접속을 막는 경우가 있어, 이때는 Vercel 또는 Netlify 배포 URL을 사용하는 것이 안전합니다.

## 빌드 확인

```bash
npm run build
npm run preview
```

`npm run build` 실행 후 `dist` 폴더가 생성됩니다. `npm run preview`로 배포 산출물을 로컬에서 확인할 수 있습니다.

preview 서버도 네트워크 접근을 위해 `0.0.0.0`으로 실행됩니다.

- 현재 PC에서 확인: `http://127.0.0.1:4173`
- 같은 네트워크의 다른 기기에서 확인: `http://<PC의 IPv4 주소>:4173`

`npm run preview:host`를 사용해도 같은 방식으로 실행됩니다.

## Vercel 배포

Vercel에서 프로젝트를 가져온 뒤 아래 기본 설정을 사용하면 됩니다.

- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

현재 앱은 Vite 기본 asset path를 사용하며, Vercel 도메인 루트 배포 기준으로 별도 `base` 설정이 필요하지 않습니다.

제출용 URL은 로컬 네트워크 주소보다 Vercel에서 생성되는 `https://...vercel.app` 주소를 사용하는 것을 권장합니다.

## Netlify 배포

GitHub 또는 Vercel 연결이 어렵다면 Netlify Drop으로 정적 배포할 수 있습니다.

1. 로컬에서 빌드합니다.

```bash
npm install
npm run build
```

2. 프로젝트 루트에 생성된 `dist` 폴더를 확인합니다.
3. Netlify Drop 페이지에 `dist` 폴더를 업로드합니다.
4. 생성된 `https://...netlify.app` 주소를 공유합니다.

Netlify Drop으로 배포할 때도 업로드 대상은 프로젝트 전체 폴더가 아니라 `dist` 폴더입니다.

## GitHub 업로드 전 확인

`node_modules`와 `dist`는 GitHub에 올리지 않습니다. Vercel이 배포할 때 `npm install`과 `npm run build`를 직접 실행해 필요한 파일과 배포 산출물을 생성합니다.

이미 `git add .`를 실행해서 `node_modules` 또는 `dist`가 staging 되었다면 아래 명령으로 Git 추적 대상에서 제거합니다. 실제 폴더가 삭제되는 것은 아니고 Git staging 대상에서만 빠집니다.

```bash
git rm -r --cached node_modules
git rm -r --cached dist
```

`pathspec did not match` 오류가 나오면 이미 Git 추적 대상이 아니라는 뜻이므로 무시해도 됩니다.

Windows에서 LF/CRLF 줄바꿈 경고가 많이 보이면 아래 설정을 사용할 수 있습니다. 기능 오류가 아니라 경고 완화용 설정입니다.

```bash
git config --global core.autocrlf true
```

정리 후 아래 순서로 확인하고 커밋합니다.

```bash
git status
git add .
git status
git commit -m "initial deploy"
```

`git status`에서 `node_modules/`, `dist/`, `.env`가 보이면 안 됩니다. `package.json`, `package-lock.json`, `index.html`, `src/`, `vite.config.js`, `README.md`는 Git에 포함될 수 있습니다.

GitHub에서 새 repository를 만든 뒤 원격 저장소를 연결합니다.

```bash
git branch -M main
git remote add origin https://github.com/사용자아이디/저장소이름.git
git push -u origin main
```

이미 `origin`이 있다면 먼저 확인합니다.

```bash
git remote -v
```

기존 `origin`을 바꿔야 하면 아래 명령을 사용합니다.

```bash
git remote set-url origin https://github.com/사용자아이디/저장소이름.git
```

제출용 배포 설정은 Vite 기준으로 유지합니다.

- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

`localhost`, `127.0.0.1`, `192.168.x.x`, `10.x.x.x` 주소는 제출용 URL이 아닙니다. 제출용으로는 Vercel 또는 Netlify에서 생성된 `https://...` URL을 사용합니다.

## 보안 메모

- 실제 AI API 또는 외부 API 키를 사용하지 않습니다.
- 사용자 정확한 주소나 현재 위치를 수집하지 않습니다.
- 기관 정보와 추천 예시는 프로젝트 내 정적 데이터 기반으로 동작합니다.
