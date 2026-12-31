<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# LOOP 웹 개발 규칙

LOOP는 좋아하는 곡과 안무로 나에게 맞는 수업을 찾아주는 댄스 클래스 탐색 서비스입니다.
코드 작성, 리뷰, 이슈, 커밋, PR에 모두 아래 규칙을 적용합니다. 답변과 문서는 한국어로 씁니다.

## 기술 스택

- Next.js (App Router), TypeScript
- Tailwind CSS v4 (설정 파일 없이 `src/shared/styles/`의 CSS에서 토큰 관리)
- TanStack Query, ky
- MSW (API 목킹), SVGR (SVG를 컴포넌트로 import)
- 패키지 매니저는 pnpm만 사용합니다.

## 명령어

```bash
pnpm dev           # 개발 서버
pnpm lint          # ESLint 검사
pnpm format        # Prettier 적용
pnpm format:check  # Prettier 검사
pnpm build         # 빌드
```

작업을 마치면 `pnpm lint`, `pnpm format:check`, `pnpm build`가 통과하는지 확인합니다. CI에서도 같은 검사를 합니다.

## 폴더 구조

```
src/
├─ app/        # 라우트, 레이아웃, 화면 조립
├─ domains/    # 도메인별 코드 (예: class, like, user)
│  └─ class/
│     ├─ components/class-card/class-card.tsx
│     ├─ hooks/use-class-list.ts
│     ├─ apis/get-class-list.ts
│     └─ types.ts
└─ shared/     # 공통 코드
   ├─ apis/  assets/  components/  constants/  hooks/
   └─ mocks/  styles/  types/  utils/
```

- 한 도메인에서만 쓰면 그 도메인에, 버튼 같은 기본 요소와 두 도메인 이상에서 쓰는 코드는 `shared`에 둡니다.
- import 방향은 `app` → `domains` → `shared`입니다. `shared`에서 `app`, `domains`를, `domains`에서 `app`을 import하지 않습니다.
- `shared/components/`에는 UI 컴포넌트만 둡니다. Provider는 넣지 않습니다.

## 네이밍

| 대상 | 규칙 | 예시 |
| --- | --- | --- |
| 파일, 폴더 | kebab-case | `class-card.tsx` |
| 묶는 폴더 / 개별 컴포넌트 폴더 | 복수 / 단수 | `components/` / `class-card/` |
| 컴포넌트 | PascalCase, 의도 + 종류 | `ClassCard`, `GenreChip` |
| 변수 | camelCase | `classList` |
| 함수 | camelCase, 동사 + 명사 | `getClassList`, `postLike` |
| boolean | `is`, `has`, `should`로 시작 | `isModalOpen` |
| 상수 | UPPER_SNAKE_CASE | `TOAST_DURATION` |
| 타입 | PascalCase | `ClassCardProps` |
| 이벤트 props | `on` + 명사 + 동사 | `onLikeClick` (`onClickLike` 금지) |
| 이벤트 구현 함수 | `handle` + 명사 + 동사 | `handleLikeClick` |
| SVG | `ic-[모양]-[변형].svg` | `ic-heart-fill.svg` |
| PNG, JPG | `img-[무엇]` | `img-banner.png` |

- `handle`은 이벤트 핸들러에만 씁니다.
- 함수 동사: `get` 가져와 반환, `find` 배열에서 찾기, `create` 새 값 생성, `check` 로직 확인, `convert` 형태 변환, `filter` 배열 필터링
- 의미를 알기 어려운 숫자는 상수로 분리합니다.

## 타입

- 기본은 `interface`를 쓰고, 유니언처럼 `interface`로 표현할 수 없을 때만 `type`을 씁니다.
- 컴포넌트 props 타입은 `Props`, API 타입은 `Request` 또는 `Response`로 끝냅니다.
- 타입만 가져올 때는 `import type`을 씁니다.

## 컴포넌트와 코드

```tsx
interface ClassCardProps {
  title: string;
  onCardClick: () => void;
}

const ClassCard = ({ title, onCardClick }: ClassCardProps) => {
  return (
    <article>
      <h3 className="text-h3 text-primary">{title}</h3>
      <button type="button" onClick={onCardClick}>
        자세히 보기
      </button>
    </article>
  );
};

export default ClassCard;
```

- 컴포넌트는 화살표 함수로 만들고, props를 구조 분해하고, 파일 끝에서 `export default` 합니다.
- 의미 없는 `div` 대신 시맨틱 태그를 쓰고, 감쌀 필요가 없으면 fragment를 씁니다. children이 없으면 self-closing으로 씁니다.
- 상태와 핸들러가 많아지면 `use`로 시작하는 훅으로 분리해 `hooks/`에 두고, 컴포넌트에는 UI만 남깁니다.
- `for` 문 대신 `map`, `forEach`, `filter`를 쓰고, 배열은 스프레드 문법으로 복사합니다.
- 리스트의 `key`는 고유한 `id`를 씁니다. index는 순서와 개수가 바뀌지 않는 정적 리스트에만 쓰고, 랜덤 값은 쓰지 않습니다.
- 상위 폴더는 `../` 대신 절대 경로 `@/`로 import합니다.
- 이미지의 `alt`, 버튼의 이름, 키보드 조작, 모달 포커스 이동 같은 접근성을 챙깁니다.

## API

- API 함수는 `apis/` 폴더에 두고, `@/shared/apis/ky-instance`의 `apiClient`로 요청합니다.
- queryKey는 `src/shared/constants/query-key.ts` 한 파일에서 관리합니다. 다른 파일에 직접 적지 않습니다.
- MSW 핸들러는 `src/shared/mocks/handlers.ts`에 등록합니다.

## 스타일

- 라이트 모드만 지원합니다. `dark:` 클래스나 다크 모드용 색상을 추가하지 않습니다.
- `src/shared/styles/`의 디자인 토큰만 사용합니다. Tailwind 기본 색상, 글자 크기, 모서리(`bg-red-500`, `text-sm`, `rounded-xl` 등)는 꺼져 있어 적용되지 않습니다.
- `--gray-50` 같은 팔레트 변수나 hex 값을 직접 쓰지 않고, 의미가 담긴 토큰을 씁니다.
  - 배경: `bg-default`, `bg-surface`, `bg-muted`, `bg-inverse`
  - 글자색: `text-primary`, `text-secondary`, `text-tertiary`, `text-disabled`, `text-inverse`
  - 테두리: `border-default`, `border-strong`, `border-focus`
  - 브랜드: `bg-main-fill`, `text-main-on-fill`, `text-main-text`, `bg-main-subtle` (`mint`, `orange`도 `colors.css`에서 확인)
  - 글자 크기: `text-h2`, `text-h3`, `text-t2`, `text-b1-regular`, `text-b2-bold`, `text-b2-medium`, `text-b2-regular`, `text-c1-medium`, `text-c1` (줄 간격과 굵기 포함)
  - 모서리: `rounded-xs`, `rounded-sm`, `rounded-sm-md`, `rounded-md`, `rounded-lg`
- 간격은 Tailwind 기본값을 씁니다.
- 아이콘은 `src/shared/assets/icons/`에 두고 컴포넌트로 import합니다. 색을 바꿔 쓸 아이콘은 SVG의 색상값을 `currentColor`로 바꿉니다.

## 브랜치, 이슈, 커밋, PR

- 작업 전에 이슈를 먼저 만들고, `develop`에서 브랜치를 만들어 `develop`으로 PR을 보냅니다. 이슈와 PR은 하나에 작업 하나만 담습니다.
- 브랜치: `종류/기능명/#이슈번호` (예: `feat/class-card/#12`). 종류는 `init`, `feat`, `fix`, `refactor`, `docs`입니다.
- 이슈와 PR 제목: `[Type] 한 줄 설명` (예: `[Feat] 버튼 컴포넌트 구현`). 본문은 `.github`의 템플릿을 따릅니다.
- 커밋: `type: 메시지`. 기능 단위로 작게 나누고 구체적으로 씁니다.
  - 좋음: `fix: ClassCard 이미지 비율 16:9로 수정` / 나쁨: `fix: 리뷰 반영`
  - `feat` 새 기능, `fix` 버그 수정, `refactor` 동작 변화 없는 개선, `style` UI 스타일, `asset` 이미지·폰트 추가, `init` 초기 세팅, `chore` 패키지·빌드 설정, `docs` 문서, `test` 테스트, `rename` 파일명 수정·이동, `remove` 파일 삭제, `revert` 되돌리기, `hotfix` 급한 치명적 버그

## 코드 리뷰

- 부드러운 존댓말로 쓰고, 문제가 되는 이유와 대안을 함께 적습니다.
- 코멘트 앞에 중요도를 붙입니다. `[p1]` 꼭 반영, `[p2]` 가급적 반영, `[p3]` 가벼운 의견이나 질문

컨벤션이 바뀌면 이 파일과 `.coderabbit.yaml`을 함께 수정합니다.

## 작업 방식

- 요청받은 범위만 수정합니다. 관련 없는 리팩터링이나 파일 정리는 하지 않고 제안만 합니다.
- 새 컴포넌트, 훅, 유틸을 만들기 전에 `shared`와 해당 도메인에 이미 있는지 먼저 확인합니다.
- 패키지 추가, 설정 파일 변경, 폴더 구조 변경은 먼저 물어봅니다.
- 필요한 디자인 토큰이나 API 명세가 없으면 임의로 만들지 않고 물어봅니다.
- 린트나 타입 오류를 `any`, `@ts-ignore`, `eslint-disable`로 숨기지 않습니다.
- 커밋, 푸시, PR 생성은 요청받았을 때만 합니다.
- `.env` 파일과 API 키는 커밋하지 않습니다.