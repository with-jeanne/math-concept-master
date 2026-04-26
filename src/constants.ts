export interface MathConcept {
    name: string;
    difficulty: number; // 1 to 5
  }
  
  export interface MathSubCategory {
    title: string;
    concepts: MathConcept[];
  }
  
  export interface MathCategory {
    id: string;
    title: string;
    icon: string;
    subCategories: MathSubCategory[];
  }
  
  export const MATH_CURRICULUM: MathCategory[] = [
    {
      id: 'es',
      title: '초등 기초 수학',
      icon: '🏫',
      subCategories: [
        {
          title: '산수',
          concepts: [
            { name: '자연수의 사칙연산', difficulty: 1 },
            { name: '분수와 소수', difficulty: 2 },
            { name: '비와 비율', difficulty: 3 }
          ]
        },
        {
          title: '기하',
          concepts: [
            { name: '평면도형의 성질', difficulty: 1 },
            { name: '원의 구성 요소', difficulty: 2 },
            { name: '입체도형의 기초', difficulty: 2 }
          ]
        },
        {
          title: '통계',
          concepts: [
            { name: '표와 그래프', difficulty: 1 },
            { name: '평균과 가능성', difficulty: 2 }
          ]
        }
      ]
    },
    {
      id: 'ms1',
      title: '중학교 1학년',
      icon: '🎒',
      subCategories: [
        {
          title: '1학기',
          concepts: [
            { name: '소인수분해', difficulty: 1 },
            { name: '최대공약수와 최소공배수', difficulty: 2 },
            { name: '정수와 유리수', difficulty: 1 },
            { name: '유리수의 계산', difficulty: 2 },
            { name: '문자의 사용과 식', difficulty: 2 },
            { name: '일차방정식', difficulty: 3 },
            { name: '좌표평면과 그래프', difficulty: 2 }
          ]
        },
        {
          title: '2학기',
          concepts: [
            { name: '기본 도형', difficulty: 1 },
            { name: '위치 관계', difficulty: 2 },
            { name: '작도와 합동', difficulty: 2 },
            { name: '다각형', difficulty: 2 },
            { name: '원과 부채꼴', difficulty: 3 },
            { name: '다면체와 회전체', difficulty: 2 },
            { name: '입체도형의 겉넓이와 부피', difficulty: 3 },
            { name: '통계 (대푯값 포함)', difficulty: 2 }
          ]
        }
      ]
    },
    {
      id: 'ms2',
      title: '중학교 2학년',
      icon: '📝',
      subCategories: [
        {
          title: '1학기',
          concepts: [
            { name: '유리수와 순환소수', difficulty: 2 },
            { name: '지수법칙', difficulty: 2 },
            { name: '다항식의 계산', difficulty: 2 },
            { name: '일차부등식', difficulty: 3 },
            { name: '연립일차방정식', difficulty: 3 },
            { name: '일차함수와 그래프', difficulty: 4 }
          ]
        },
        {
          title: '2학기',
          concepts: [
            { name: '삼각형의 성질', difficulty: 2 },
            { name: '사각형의 성질', difficulty: 2 },
            { name: '도형의 닮음', difficulty: 4 },
            { name: '평행선과 선분의 길이의 비', difficulty: 4 },
            { name: '피타고라스 정리', difficulty: 3 },
            { name: '확률', difficulty: 3 }
          ]
        }
      ]
    },
    {
      id: 'ms3',
      title: '중학교 3학년',
      icon: '🎓',
      subCategories: [
        {
          title: '1학기',
          concepts: [
            { name: '제곱근과 실수', difficulty: 3 },
            { name: '근호를 포함한 식의 계산', difficulty: 3 },
            { name: '다항식의 곱셈', difficulty: 3 },
            { name: '인수분해', difficulty: 4 },
            { name: '이차방정식', difficulty: 4 },
            { name: '이차함수와 그래프', difficulty: 5 }
          ]
        },
        {
          title: '2학기',
          concepts: [
            { name: '삼각비', difficulty: 3 },
            { name: '삼각비의 활용', difficulty: 4 },
            { name: '원의 성질', difficulty: 3 },
            { name: '원주각', difficulty: 4 },
            { name: '통계 (산포도와 상관관계)', difficulty: 2 }
          ]
        }
      ]
    },
    {
      id: 'hs_common',
      title: '고등 공통수학',
      icon: '📚',
      subCategories: [
        {
          title: '공통수학 1',
          concepts: [
            { name: '다항식의 연산', difficulty: 2 },
            { name: '항등식과 나머지 정리', difficulty: 3 },
            { name: '인수분해', difficulty: 3 },
            { name: '복소수', difficulty: 3 },
            { name: '이차방정식', difficulty: 3 },
            { name: '이차함수', difficulty: 4 },
            { name: '여러 가지 방정식', difficulty: 4 },
            { name: '여러 가지 부등식', difficulty: 4 },
            { name: '경우의 수', difficulty: 3 },
            { name: '행렬', difficulty: 3 }
          ]
        },
        {
          title: '공통수학 2',
          concepts: [
            { name: '집합', difficulty: 2 },
            { name: '명제', difficulty: 3 },
            { name: '함수', difficulty: 4 },
            { name: '유리함수와 무리함수', difficulty: 4 },
            { name: '평면좌표', difficulty: 3 },
            { name: '직선의 방정식', difficulty: 3 },
            { name: '원의 방정식', difficulty: 5 },
            { name: '도형의 이동', difficulty: 3 }
          ]
        }
      ]
    },
    {
      id: 'hs_elective_gen',
      title: '고등 일반 선택',
      icon: '🧪',
      subCategories: [
        {
          title: '대수',
          concepts: [
            { name: '지수와 로그', difficulty: 3 },
            { name: '지수함수와 로그함수', difficulty: 4 },
            { name: '삼각함수', difficulty: 4 },
            { name: '삼각함수의 그래프', difficulty: 5 },
            { name: '수열', difficulty: 3 },
            { name: '등차수열과 등비수열', difficulty: 3 },
            { name: '수열의 합', difficulty: 4 },
            { name: '수학적 귀납법', difficulty: 5 }
          ]
        },
        {
          title: '미적분 I',
          concepts: [
            { name: '함수의 극한', difficulty: 3 },
            { name: '함수의 연속', difficulty: 3 },
            { name: '미분계수와 도함수', difficulty: 4 },
            { name: '도함수의 활용', difficulty: 5 },
            { name: '부정적분', difficulty: 4 },
            { name: '정적분', difficulty: 4 },
            { name: '정적분의 활용', difficulty: 5 }
          ]
        },
        {
          title: '확률과 통계',
          concepts: [
            { name: '순열과 조합', difficulty: 3 },
            { name: '이항정리', difficulty: 3 },
            { name: '확률의 뜻과 활용', difficulty: 3 },
            { name: '조건부확률', difficulty: 4 },
            { name: '이산확률분포', difficulty: 4 },
            { name: '정규분포', difficulty: 4 },
            { name: '통계적 추정', difficulty: 4 }
          ]
        }
      ]
    },
    {
      id: 'hs_elective_career',
      title: '고등 진로 선택',
      icon: '🔬',
      subCategories: [
        {
          title: '미적분 II',
          concepts: [
            { name: '수열의 극한', difficulty: 4 },
            { name: '급수', difficulty: 4 },
            { name: '여러 가지 함수의 미분', difficulty: 4 },
            { name: '여러 가지 미분법', difficulty: 5 },
            { name: '도함수의 활용(심화)', difficulty: 5 },
            { name: '여러 가지 적분법', difficulty: 5 },
            { name: '정적분의 활용(심화)', difficulty: 5 }
          ]
        },
        {
          title: '기하',
          concepts: [
            { name: '이차곡선', difficulty: 4 },
            { name: '평면벡터', difficulty: 4 },
            { name: '벡터의 연산', difficulty: 3 },
            { name: '평면벡터의 성분과 내적', difficulty: 4 },
            { name: '공간도형', difficulty: 5 },
            { name: '공간좌표', difficulty: 4 }
          ]
        }
      ]
    },
    {
      id: 'extra_curriculum',
      title: '교과+',
      icon: '➕',
      subCategories: [
        {
          title: '교과! (경시 수학)',
          concepts: [
            { name: 'KMO 입문 정수론', difficulty: 4 },
            { name: '경시 기하 기초', difficulty: 4 },
            { name: '조합론적 사고력', difficulty: 4 },
            { name: '비둘기집의 원리', difficulty: 3 },
            { name: '수학적 귀납법 심화', difficulty: 4 },
            { name: '고난도 부등식 증명', difficulty: 5 }
          ]
        },
        {
          title: '교과? (흥미 수학)',
          concepts: [
            { name: '마방진의 원리', difficulty: 2 },
            { name: '수학 보드게임 전략', difficulty: 2 },
            { name: '카드 마술 속 수학', difficulty: 3 },
            { name: '페르마의 마지막 정리', difficulty: 4 },
            { name: '밀레니엄 7대 난제', difficulty: 5 },
            { name: '수학자들의 비하인드 스토리', difficulty: 2 }
          ]
        },
        {
          title: '교과* (실생활 수학)',
          concepts: [
            { name: '암호와 소수의 원리', difficulty: 3 },
            { name: 'AI와 행렬의 관계', difficulty: 4 },
            { name: '검색 엔진 알고리즘', difficulty: 4 },
            { name: '금융 수학 (복리와 연금)', difficulty: 3 },
            { name: '스포츠 통계 분석', difficulty: 3 },
            { name: '건축물 속의 기하학', difficulty: 3 }
          ]
        }
      ]
    }
  ];