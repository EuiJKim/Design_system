// Comparison Tool — Bilingual data & rendering
(function () {
  'use strict';

  var METHODS = {
    'atomic-design': {
      accent: '#E74C3C',
      en: {
        name: 'Atomic Design',
        meta: 'Brad Frost · 2013',
        ratings: { learning: 3, scalability: 5, adoption: 4, tooling: 2, flexibility: 3 },
        pros: ['Clear hierarchy for designers & developers', 'Promotes reusability across projects', 'Scales well for large design systems', 'Natural fit with component frameworks', 'Excellent design-to-dev handoff'],
        cons: ['Classification ambiguity (molecule vs organism)', 'Over-engineered for small projects', 'Doesn\'t address CSS naming or specificity', 'Template vs page distinction confusing'],
        best: 'Teams building scalable design systems from scratch, especially with React/Vue/Svelte.'
      },
      ko: {
        name: 'Atomic Design',
        meta: 'Brad Frost · 2013',
        ratings: { learning: 3, scalability: 5, adoption: 4, tooling: 2, flexibility: 3 },
        pros: ['디자이너와 개발자가 공유하는 명확한 계층 구조', '프로젝트 간 재사용성 촉진', '대규모 디자인 시스템에 적합', '컴포넌트 프레임워크와 자연스러운 조합', '디자인-개발 핸드오프에 탁월'],
        cons: ['분류 모호성 (molecule vs organism)', '소규모 프로젝트에는 과한 설계', 'CSS 네이밍이나 특이성 미다룸', 'Template vs Page 구분이 혼란'],
        best: '처음부터 확장 가능한 디자인 시스템을 구축하는 팀에 적합. React/Vue/Svelte와 특히 잘 맞음.'
      }
    },
    'bem': {
      accent: '#3498DB',
      en: {
        name: 'BEM',
        meta: 'Yandex · 2009',
        ratings: { learning: 2, scalability: 4, adoption: 5, tooling: 1, flexibility: 3 },
        pros: ['Eliminates specificity conflicts', 'Self-documenting class names', 'Easy to learn, low barrier', 'Framework-agnostic', 'Faster code reviews'],
        cons: ['Verbose class names', 'No file organization guidance', 'Modifier chains bloat HTML', 'Grandchild naming is awkward'],
        best: 'Large teams with shared codebases where CSS conflicts are a real problem.'
      },
      ko: {
        name: 'BEM',
        meta: 'Yandex · 2009',
        ratings: { learning: 2, scalability: 4, adoption: 5, tooling: 1, flexibility: 3 },
        pros: ['특이성 충돌 제거', '자기 설명적인 클래스 이름', '쉬운 학습, 낮은 진입 장벽', '프레임워크 독립적', '빠른 코드 리뷰'],
        cons: ['장황한 클래스 이름', '파일 구조 가이드 없음', 'Modifier 체인이 HTML 비대화', '손자 요소 네이밍 어색'],
        best: 'CSS 충돌이 실제 문제인 공유 코드베이스의 대규모 팀에 적합.'
      }
    },
    'oocss': {
      accent: '#2ECC71',
      en: {
        name: 'OOCSS',
        meta: 'Nicole Sullivan · 2009',
        ratings: { learning: 3, scalability: 3, adoption: 3, tooling: 1, flexibility: 4 },
        pros: ['Reduces CSS duplication dramatically', 'Smaller file sizes, better performance', 'Encourages reusability', 'Framework-agnostic', 'Great for performance-critical sites'],
        cons: ['Requires discipline to maintain separation', 'Class soup in HTML markup', 'Naming conventions not specified', 'Hard to enforce across teams'],
        best: 'Performance-critical sites and teams wanting minimal CSS output.'
      },
      ko: {
        name: 'OOCSS',
        meta: 'Nicole Sullivan · 2009',
        ratings: { learning: 3, scalability: 3, adoption: 3, tooling: 1, flexibility: 4 },
        pros: ['CSS 중복 대폭 감소', '작은 파일 크기, 나은 성능', '재사용성 촉진', '프레임워크 독립적', '성능 중시 사이트에 적합'],
        cons: ['분리 유지에 규율 필요', 'HTML 마크업에 클래스 범벅', '네이밍 규칙 미지정', '팀 전체 적용 어려움'],
        best: '성능이 중요한 사이트와 최소 CSS를 원하는 팀에 적합.'
      }
    },
    'smacss': {
      accent: '#9B59B6',
      en: {
        name: 'SMACSS',
        meta: 'Jonathan Snook · 2011',
        ratings: { learning: 3, scalability: 4, adoption: 3, tooling: 1, flexibility: 5 },
        pros: ['Flexible categorization system', 'Good documentation approach', 'Works with existing CSS', 'Prefixes prevent naming conflicts', 'Incremental adoption possible'],
        cons: ['Category overlap (module vs layout)', 'Less strict than BEM', 'State classes can proliferate', 'Theme layer often underused'],
        best: 'Mid-to-large projects needing organized CSS without strict enforcement.'
      },
      ko: {
        name: 'SMACSS',
        meta: 'Jonathan Snook · 2011',
        ratings: { learning: 3, scalability: 4, adoption: 3, tooling: 1, flexibility: 5 },
        pros: ['유연한 분류 시스템', '좋은 문서화 접근법', '기존 CSS와 호환', '접두사로 네이밍 충돌 방지', '점진적 도입 가능'],
        cons: ['카테고리 겹침 (module vs layout)', 'BEM보다 덜 엄격', 'State 클래스 증식 가능', 'Theme 레이어 미활용'],
        best: '엄격한 규칙 없이 체계적인 CSS가 필요한 중대형 프로젝트에 적합.'
      }
    },
    'itcss': {
      accent: '#E67E22',
      en: {
        name: 'ITCSS',
        meta: 'Harry Roberts · 2015',
        ratings: { learning: 4, scalability: 5, adoption: 3, tooling: 3, flexibility: 3 },
        pros: ['Eliminates specificity conflicts', 'Logical layer ordering', 'Combines well with BEM', 'Scales to large codebases', 'Systematic code reviews'],
        cons: ['High learning curve', 'Requires preprocessor for full benefit', 'All-or-nothing adoption', '7 layers can feel heavy'],
        best: 'Large-scale projects where CSS specificity battles are a real problem.'
      },
      ko: {
        name: 'ITCSS',
        meta: 'Harry Roberts · 2015',
        ratings: { learning: 4, scalability: 5, adoption: 3, tooling: 3, flexibility: 3 },
        pros: ['특이성 충돌 완전 제거', '논리적 레이어 순서', 'BEM과 훌륭한 조합', '대규모 코드베이스 확장 가능', '체계적 코드 리뷰'],
        cons: ['높은 학습 곡선', '전처리기 필요', '전면 도입 필수', '7개 레이어가 무겁게 느껴짐'],
        best: 'CSS 특이성 전쟁이 실제 문제인 대규모 프로젝트에 적합.'
      }
    },
    'design-tokens': {
      accent: '#1ABC9C',
      en: {
        name: 'Design Tokens',
        meta: 'Salesforce / W3C',
        ratings: { learning: 3, scalability: 5, adoption: 4, tooling: 4, flexibility: 5 },
        pros: ['Single source of truth', 'Theme switching is trivial', 'Works across all platforms', 'W3C standardization', 'Automates design-to-code'],
        cons: ['Naming taxonomy takes effort', 'Over-tokenizing can be rigid', 'Tooling setup learning curve', 'W3C spec still in draft'],
        best: 'Multi-platform design systems where theming is a core requirement.'
      },
      ko: {
        name: 'Design Tokens',
        meta: 'Salesforce / W3C',
        ratings: { learning: 3, scalability: 5, adoption: 4, tooling: 4, flexibility: 5 },
        pros: ['단일 진실 공급원', '테마 전환이 간단', '모든 플랫폼 호환', 'W3C 표준화', '디자인-코드 자동화'],
        cons: ['네이밍 분류 체계에 노력 필요', '과도한 토큰화는 경직', '도구 설정 학습 곡선', 'W3C 스펙 아직 초안'],
        best: '테마가 핵심 요구사항인 멀티 플랫폼 디자인 시스템에 적합.'
      }
    },
    '7-1-sass': {
      accent: '#E91E63',
      en: {
        name: '7-1 SASS Pattern',
        meta: 'Hugo Giraudel',
        ratings: { learning: 2, scalability: 4, adoption: 3, tooling: 3, flexibility: 4 },
        pros: ['Clear file organization', 'Easy to find any style', 'Works with any SASS project', 'Good separation of concerns', 'Team-friendly structure'],
        cons: ['Requires SASS/SCSS preprocessor', 'Heavy for small projects', 'Some folders may stay empty', 'Import order matters', 'Doesn\'t solve naming conflicts'],
        best: 'Large SASS/SCSS projects needing clear, predictable file organization.'
      },
      ko: {
        name: '7-1 SASS 패턴',
        meta: 'Hugo Giraudel',
        ratings: { learning: 2, scalability: 4, adoption: 3, tooling: 3, flexibility: 4 },
        pros: ['명확한 파일 구성', '어떤 스타일이든 쉽게 찾기', 'SASS 프로젝트와 호환', '관심사 분리 우수', '팀 친화적 구조'],
        cons: ['SASS/SCSS 전처리기 필수', '소규모 프로젝트에 과함', '일부 폴더 비어있을 수 있음', '임포트 순서 중요', '네이밍 충돌 미해결'],
        best: '명확하고 예측 가능한 파일 구성이 필요한 대규모 SASS/SCSS 프로젝트에 적합.'
      }
    },
    'feature-sliced': {
      accent: '#00BCD4',
      en: {
        name: 'Feature-Sliced Design',
        meta: 'FE Community',
        ratings: { learning: 5, scalability: 5, adoption: 2, tooling: 2, flexibility: 3 },
        pros: ['Clear dependency rules', 'Prevents circular imports', 'Feature isolation', 'Good for large teams', 'Domain-driven organization'],
        cons: ['High learning curve', 'Verbose file structure', 'Debatable layer boundaries', 'Less useful for small apps', 'Relatively new methodology'],
        best: 'Medium-to-large frontend apps with well-defined features and multiple developers.'
      },
      ko: {
        name: 'Feature-Sliced Design',
        meta: 'FE 커뮤니티',
        ratings: { learning: 5, scalability: 5, adoption: 2, tooling: 2, flexibility: 3 },
        pros: ['명확한 의존성 규칙', '순환 임포트 방지', '기능 격리', '대규모 팀에 적합', '도메인 중심 구성'],
        cons: ['높은 학습 곡선', '장황한 파일 구조', '레이어 경계 논쟁', '소규모 앱에 불필요', '비교적 새로운 방법론'],
        best: '기능이 잘 정의된 중대형 프론트엔드 앱에 적합.'
      }
    },
    'component-driven': {
      accent: '#FF9800',
      en: {
        name: 'Component-Driven Dev',
        meta: 'Storybook / Chromatic',
        ratings: { learning: 2, scalability: 4, adoption: 4, tooling: 5, flexibility: 4 },
        pros: ['Living documentation', 'Visual regression testing', 'Faster isolated development', 'Prevents side effects', 'Great team collaboration'],
        cons: ['Storybook setup overhead', 'Story maintenance burden', 'Can drift from actual usage', 'Not a CSS methodology', 'Requires full team buy-in'],
        best: 'Teams building component libraries, design system documentation, and visual QA.'
      },
      ko: {
        name: 'Component-Driven Dev',
        meta: 'Storybook / Chromatic',
        ratings: { learning: 2, scalability: 4, adoption: 4, tooling: 5, flexibility: 4 },
        pros: ['살아있는 문서화', '시각적 회귀 테스트', '격리된 개발로 속도 향상', '사이드 이펙트 방지', '팀 협업에 탁월'],
        cons: ['Storybook 설정 오버헤드', '스토리 유지보수 부담', '실제 사용과 괴리 가능', 'CSS 방법론이 아님', '팀 전체 동의 필요'],
        best: '컴포넌트 라이브러리, 디자인 시스템 문서화, 시각적 QA를 구축하는 팀에 적합.'
      }
    },
    'utility-first': {
      accent: '#06B6D4',
      en: {
        name: 'Utility-First CSS',
        meta: 'Adam Wathan · 2017',
        ratings: { learning: 2, scalability: 4, adoption: 4, tooling: 4, flexibility: 4 },
        pros: ['Fastest development speed', 'Built-in design constraints', 'No naming decisions needed', 'Tiny production CSS', 'No side effects from changes'],
        cons: ['Verbose HTML classes', 'Hard to read class strings', 'Learning utility names', 'Not true separation of concerns', 'Refactoring touches every file'],
        best: 'Rapid prototyping and teams wanting built-in design consistency with speed.'
      },
      ko: {
        name: 'Utility-First CSS',
        meta: 'Adam Wathan · 2017',
        ratings: { learning: 2, scalability: 4, adoption: 4, tooling: 4, flexibility: 4 },
        pros: ['가장 빠른 개발 속도', '내장된 디자인 제약', '네이밍 결정 불필요', '초소형 프로덕션 CSS', '변경 시 사이드 이펙트 없음'],
        cons: ['장황한 HTML 클래스', '읽기 어려운 클래스 문자열', '유틸리티 이름 학습 필요', '관심사 분리 아님', '리팩토링 시 모든 파일 수정'],
        best: '빠른 프로토타이핑과 내장된 디자인 일관성을 원하는 팀에 적합.'
      }
    },
    'bpm-abem': {
      accent: '#8B5CF6',
      en: {
        name: 'BPM / ABEM',
        meta: 'Modern CSS Evolution',
        ratings: { learning: 3, scalability: 4, adoption: 2, tooling: 2, flexibility: 5 },
        pros: ['Powerful theming via CSS variables', 'Reduces modifier class explosion', 'Runtime theme switching', 'Backwards compatible with BEM', 'Combines structure and flexibility'],
        cons: ['Older browser support concerns', 'Debugging custom properties harder', 'Property naming taxonomy needed', 'Adds overhead to BEM', 'Relatively niche methodology'],
        best: 'Multi-brand design systems, dark mode, and runtime theming requirements.'
      },
      ko: {
        name: 'BPM / ABEM',
        meta: '모던 CSS 진화',
        ratings: { learning: 3, scalability: 4, adoption: 2, tooling: 2, flexibility: 5 },
        pros: ['CSS 변수로 강력한 테마', 'Modifier 클래스 폭발 감소', '런타임 테마 전환', 'BEM과 역호환', '구조와 유연성의 결합'],
        cons: ['구형 브라우저 지원 우려', '커스텀 속성 디버깅 어려움', '속성 네이밍 분류 필요', 'BEM에 개념 추가 부담', '비교적 니치한 방법론'],
        best: '멀티 브랜드 디자인 시스템, 다크 모드, 런타임 테마 전환이 필요한 경우에 적합.'
      }
    },
    'shape-up': {
      accent: '#F59E0B',
      en: {
        name: 'Shape Up',
        meta: 'Basecamp · 2019',
        ratings: { learning: 3, scalability: 3, adoption: 2, tooling: 1, flexibility: 4 },
        pros: ['Prevents scope creep', 'Clear accountability', 'Meaningful work chunks', 'No daily standups needed', 'Team autonomy'],
        cons: ['Shaping skill hard to learn', '6-week cycles feel long', 'Not granular for stakeholders', 'Not a CSS methodology', 'More product than design'],
        best: 'Product teams wanting structured innovation without micromanagement.'
      },
      ko: {
        name: 'Shape Up',
        meta: 'Basecamp · 2019',
        ratings: { learning: 3, scalability: 3, adoption: 2, tooling: 1, flexibility: 4 },
        pros: ['스코프 크리프 방지', '명확한 책임 소재', '의미 있는 작업 단위', '일일 스탠드업 불필요', '팀 자율성'],
        cons: ['셰이핑 스킬 습득 어려움', '6주 주기가 길게 느껴짐', '이해관계자에게 비세밀', 'CSS 방법론이 아님', '디자인보다 제품 방법론'],
        best: '마이크로매니지먼트 없이 구조화된 혁신을 원하는 제품 팀에 적합.'
      }
    },
    'domain-driven': {
      accent: '#6366F1',
      en: {
        name: 'Domain-Driven Design',
        meta: 'Eric Evans · 2003',
        ratings: { learning: 5, scalability: 5, adoption: 2, tooling: 2, flexibility: 3 },
        pros: ['Code mirrors business language', 'Clear module boundaries', 'Reduces cross-domain coupling', 'Scales with team size', 'Independently deployable domains'],
        cons: ['Highest learning curve', 'Domain boundaries subjective', 'Can create duplication', 'Overkill for simple apps', 'Requires deep business understanding'],
        best: 'Large enterprise apps with distinct business domains and multiple teams.'
      },
      ko: {
        name: 'Domain-Driven Design',
        meta: 'Eric Evans · 2003',
        ratings: { learning: 5, scalability: 5, adoption: 2, tooling: 2, flexibility: 3 },
        pros: ['코드가 비즈니스 언어 반영', '명확한 모듈 경계', '도메인 간 결합 감소', '팀 규모에 따라 확장', '도메인 독립 배포 가능'],
        cons: ['최고 수준의 학습 곡선', '도메인 경계 주관적', '중복 발생 가능', '단순 앱에 과함', '비즈니스 깊은 이해 필요'],
        best: '명확한 비즈니스 도메인과 다수의 팀이 있는 대규모 엔터프라이즈 앱에 적합.'
      }
    }
  };

  var RATING_LABELS = {
    en: { learning: 'Learning Curve', scalability: 'Scalability', adoption: 'Team Adoption', tooling: 'Tooling Required', flexibility: 'Flexibility' },
    ko: { learning: '학습 곡선', scalability: '확장성', adoption: '팀 도입 용이성', tooling: '필요 도구', flexibility: '유연성' }
  };

  var STRINGS = {
    en: { pros: 'Strengths', cons: 'Limitations', best: 'Best For', empty: 'Select a methodology to compare' },
    ko: { pros: '강점', cons: '한계', best: '적합한 상황', empty: '비교할 방법론을 선택하세요' }
  };

  function getLang() {
    var path = window.location.pathname;
    return path.indexOf('/ko/') !== -1 ? 'ko' : 'en';
  }

  function renderPanel(containerId, methodKey) {
    var container = document.getElementById(containerId);
    if (!container) return;

    if (!methodKey) {
      var lang = getLang();
      container.innerHTML = '<div class="compare-empty">' + STRINGS[lang].empty + '</div>';
      return;
    }

    var m = METHODS[methodKey];
    if (!m) return;

    var lang = getLang();
    var d = m[lang];
    var str = STRINGS[lang];
    var rl = RATING_LABELS[lang];

    var html = '';
    html += '<h2 class="compare-panel__name" style="color:' + m.accent + '">' + d.name + '</h2>';
    html += '<p class="compare-panel__meta">' + d.meta + '</p>';

    // Ratings
    html += '<div class="compare-ratings">';
    var ratingKeys = ['learning', 'scalability', 'adoption', 'tooling', 'flexibility'];
    for (var i = 0; i < ratingKeys.length; i++) {
      var key = ratingKeys[i];
      var val = d.ratings[key];
      html += '<div class="compare-rating">';
      html += '<span class="compare-rating__label">' + rl[key] + '</span>';
      html += '<div class="compare-rating__bar"><div class="compare-rating__fill" style="width:' + (val * 20) + '%;background:' + m.accent + '"></div></div>';
      html += '<span class="compare-rating__value">' + val + '/5</span>';
      html += '</div>';
    }
    html += '</div>';

    // Pros
    html += '<div class="compare-list__title compare-list__title--pro">' + str.pros + '</div>';
    html += '<ul class="compare-list">';
    for (var i = 0; i < d.pros.length; i++) {
      html += '<li>' + d.pros[i] + '</li>';
    }
    html += '</ul>';

    // Cons
    html += '<div class="compare-list__title compare-list__title--con">' + str.cons + '</div>';
    html += '<ul class="compare-list">';
    for (var i = 0; i < d.cons.length; i++) {
      html += '<li>' + d.cons[i] + '</li>';
    }
    html += '</ul>';

    // Best for
    html += '<div class="compare-best"><div class="compare-best__title">' + str.best + '</div>' + d.best + '</div>';

    container.innerHTML = html;
  }

  window.initCompare = function () {
    var selectA = document.getElementById('selectA');
    var selectB = document.getElementById('selectB');
    if (!selectA || !selectB) return;

    selectA.addEventListener('change', function () { renderPanel('panelA', this.value); });
    selectB.addEventListener('change', function () { renderPanel('panelB', this.value); });

    renderPanel('panelA', '');
    renderPanel('panelB', '');
  };

  window.METHODS_DATA = METHODS;
})();
