import type { ResumeCopy } from '@/lib/types';

/**
 * The Japanese resume, transcribed from public/rain-zhang-resume-ja.pdf.
 *
 * Verbatim, exactly as resume.en.ts is. The two PDFs were written separately
 * rather than translated from one another, so the two files match in structure
 * but not always in line count — the Japanese education block runs to six
 * lines where the English runs to five, and the skills groups list different
 * numbers of items. tests/unit/resume.test.ts checks the structure they do
 * share and deliberately does not check the counts they do not.
 */
export const resumeJa: ResumeCopy = {
  locale: 'ja',
  meta: {
    title: '履歴書 — Rain Zhang',
    description:
      'バンクーバーでコンピュータサイエンスを学ぶフルスタックエンジニア、Rain Zhang の履歴書です。このページで読めるほか、PDF もダウンロードできます。',
  },
  tagline: 'フルスタックエンジニア · サイモンフレーザー大学',
  contact: [
    [{ text: 'カナダ・バンクーバー' }],
    [
      { text: '+1 (236) 333-7191', href: 'tel:+12363337191' },
      { text: 'rainzhang.zty@gmail.com', href: 'mailto:rainzhang.zty@gmail.com' },
    ],
    [
      { text: 'rainzhang.me', href: 'https://rainzhang.me' },
      { text: 'github.com/rainzhang05', href: 'https://github.com/rainzhang05' },
    ],
    [
      {
        text: 'linkedin.com/in/rainzhang05',
        href: 'https://www.linkedin.com/in/rainzhang05',
      },
    ],
  ],
  download: 'PDF をダウンロード',
  headings: {
    experience: '経歴',
    projects: '制作物',
    skills: 'スキル',
    education: '学歴',
  },
  experience: [
    {
      id: 'resume-mnt',
      title: 'ソフトウェア・IT システム担当',
      meta: [{ text: 'MNT Realty' }, { text: 'カナダ・バンクーバー' }],
      dates: '2026年8月 – 11月',
      bullets: [
        '不動産・マンション管理会社の社内システムを担当し、要件の整理と設計から、ホスティングと保守までを行いました。',
        'MNT Realty のプラットフォームの再構築を企画し、公開ウェブサイト、居住者向けポータル、スタッフ向け管理コンソールを1つのアプリケーションにまとめました。',
        '別々の業務ツールを一か所にまとめる社内プラットフォーム「MNT Control Center」を、Next.js・Node.js・PostgreSQL で設計・開発しました。',
        'Microsoft Entra ID・Graph API・OAuth 2.0 を使い、組織アカウントでのサインインと、役割に応じたアクセス権限を設定しました。',
        '受信メールの振り分け、所有者情報の照会、社内文書をもとにしたスタッフへの回答など、定型的な事務作業を自動化しました。',
      ],
    },
    {
      id: 'resume-feitian',
      title: 'フルスタックエンジニア（インターン）',
      meta: [{ text: 'FEITIAN Technologies' }, { text: '国際部' }, { text: '中国・北京' }],
      dates: '2025年9月 – 12月',
      bullets: [
        'FIDO2 の耐量子計算機暗号（PQC）対応に向けて、WebAuthn 開発者向けプラットフォーム、Rust で実装したソフトウェア認証器、顧客向けデモサイトの企画・開発・運用を担当しました。',
        'Rust で CTAP2.1 認証器を実装しました。Linux から仮想 USB セキュリティキーとして認識されるため、ハードウェアの完成前からブラウザで ML-DSA を試せました。',
        'Docker を使い、Linux サーバーと Google Cloud Run にデプロイしました。テスト、ビルド、FIDO メタデータの毎日の更新は GitHub Actions で実行しています。',
        'ハードウェアとセキュリティのエンジニアと相談し、ツールの動作を実機に合わせました。インターン終了後も、開発者向けプラットフォームと認証器を保守しています。',
      ],
    },
  ],
  projects: [
    {
      id: 'resume-mnt-platform',
      title: 'MNT Realty プラットフォーム',
      meta: [
        { text: 'Next.js' },
        { text: 'TypeScript' },
        { text: 'Node.js' },
        { text: 'PostgreSQL' },
        { text: 'Vercel' },
      ],
      dates: '2026年8月 – 11月',
      bullets: [
        '公開ウェブサイト、居住者向けポータル、スタッフ向け管理コンソールを、サブドメインで分けた1つのアプリケーションとして作りました。',
        'ホスト名でサイトを振り分け、レイアウトとセッション Cookie もサイトごとに分けました。読み書きはすべて1つのデータストアのインターフェースを通ります。',
        'ナビゲーション、ページのアクセス制御、ファイルの配信がすべて同じ権限表を参照し、ほかの役割の権限は見えないようにしています。',
      ],
    },
    {
      id: 'resume-webauthn',
      title: 'WebAuthn 開発者向けプラットフォーム',
      meta: [
        { text: 'Python' },
        { text: 'Flask' },
        { text: 'Docker' },
        { text: 'liboqs' },
        { text: 'webauthndev.com', href: 'https://webauthndev.com' },
        {
          text: 'リポジトリ',
          href: 'https://github.com/feitiantech/postquantum-webauthn-platform',
        },
      ],
      dates: '2025年9月 – 現在',
      bullets: [
        'FIDO2 を扱う開発者のための公開ツールです。既存のツールでは PQC の認証情報を表示できなかったため、自分で作りました。実機または仮想の認証器での登録とサインイン、レスポンスのデコード、FIDO Alliance のメタデータの検索ができます。',
        'Yubico の python-fido2 をフォークし、liboqs で ML-DSA-44/65/87 を追加しました。従来のアルゴリズムもそのまま使えます。',
        'CI では、サーバー側の約120のテストファイルに加えて、フロントエンドと PQC のテストを実行しています。メタデータは GitHub Actions が毎日検証し直します。',
      ],
    },
  ],
  skills: [
    {
      id: 'languages',
      label: 'プログラミング言語',
      items: 'Python, TypeScript, JavaScript, Rust, C, C++, Java',
    },
    {
      id: 'web',
      label: 'Web',
      items: 'React, Next.js, Node.js, Flask, Tailwind CSS, HTML, CSS, REST API',
    },
    {
      id: 'data',
      label: 'データ・クラウド',
      items: 'PostgreSQL, Docker, Google Cloud, Vercel, GitHub Actions, Git, Linux',
    },
    {
      id: 'security',
      label: 'セキュリティ',
      items:
        'WebAuthn, FIDO2, CTAP2.1, OAuth 2.0, Microsoft Entra ID, 耐量子計算機暗号（ML-DSA, liboqs）',
    },
    {
      id: 'testing',
      label: 'テスト',
      items: 'pytest, Vitest, Playwright, GitHub Actions での CI',
    },
  ],
  education: {
    school: 'サイモンフレーザー大学',
    lines: ['コンピュータサイエンス専攻', 'カナダ・バンクーバー'],
    notes: [
      '2023年9月入学（学士課程）',
      '2027年12月卒業見込み',
      '累積 GPA 3.44 / 4.33',
      '成績優秀者（Dean’s Honour Roll）',
      '2024年秋学期、2025年夏学期',
    ],
  },
};
