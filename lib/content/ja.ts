import type { Copy } from '@/lib/types';

/**
 * Japanese copy for /ja. Same facts and structure as en.ts, written as Japanese
 * and not word for word: the two should say the same thing, each in the order
 * its own reader expects.
 */
export const ja: Copy = {
  locale: 'ja',
  meta: {
    title: 'Rain Zhang — フルスタックエンジニア（バンクーバー）',
    description:
      'サイモンフレーザー大学でコンピュータサイエンスを学ぶ4年生です。主に Python・TypeScript・Rust で、Web アプリケーションや開発者向けツールを開発・保守しています。',
    ogAlt:
      'Rain Zhang のポートフォリオカード。バンクーバー（BC州）のソフトウェアエンジニアで、Python・TypeScript・Rust・Next.js・React を使って Web システムを作っています。',
  },
  nav: [
    {
      id: 'work',
      label: '制作物',
      href: '#work',
    },
    {
      id: 'experience',
      label: '経歴',
      href: '#experience',
    },
    {
      id: 'contact',
      label: '連絡先',
      href: '#contact',
    },
    {
      id: 'resume',
      label: '履歴書',
      href: '/ja/resume',
    },
  ],
  intro: {
    eyebrow: 'フルスタックエンジニア · サイモンフレーザー大学 · カナダ・バンクーバー',
    heading: 'はじめまして、\nRain Zhang と申します。',
    body: 'サイモンフレーザー大学でコンピュータサイエンスを学ぶ4年生です。この1年は、セキュリティキーのメーカーと不動産管理会社で、ソフトウェアの開発と保守に携わってきました。主に Python・TypeScript・Rust を使っています。',
    resume: '履歴書',
    copyEmail: 'メールアドレスをコピー',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  sections: {
    intro: '自己紹介',
    experience: '経歴',
    work: '制作物',
    background: '学歴・スキル',
    contact: '連絡先',
  },
  labels: {
    technologies: '使用技術',
    relatedWork: '関連する制作物',
    stack: '技術構成',
    status: '現在の状況',
    maintained: '保守を継続中',
    expand: '詳細を表示',
    collapse: '詳細を隠す',
    skipToContent: '本文へスキップ',
    sectionNav: 'このページの内容',
    theme: { group: 'テーマ', system: 'システム', light: 'ライト', dark: 'ダーク' },
    navigation: {
      primary: 'メインナビゲーション',
      menu: 'メニュー',
      closeMenu: 'メニューを閉じる',
      footer: 'フッター',
      language: '言語',
    },
  },
  experiences: [
    {
      id: 'exp-mnt',
      dates: '2026年8月 – 11月',
      role: 'ソフトウェア・IT システム担当',
      org: 'MNT Realty',
      orgLine: 'MNT Realty · カナダ・バンクーバー',
      mark: {
        src: '/logos/mnt-realty.svg',
        width: 28,
        height: 28,
        scale: 1.45,
      },
      summary:
        '不動産・マンション管理会社で、ソフトウェア開発と社内 IT を担当しました。スタッフと話し合いながら要件を整理し、会社の Microsoft 365 のアカウントやデータと連携する社内システムを開発しました。',
      groups: [
        {
          label: '担当業務',
          items: [
            'MNT Realty のプラットフォームの再構築を企画し、公開ウェブサイト、居住者向けポータル、スタッフ向け管理コンソールを1つのアプリケーションにまとめました。',
            '別々の業務ツールを一か所にまとめる社内プラットフォーム「MNT Control Center」を、Next.js・Node.js・PostgreSQL で設計・開発しました。',
            'Microsoft Entra ID・Graph API・OAuth 2.0 を使い、組織アカウントでのサインインと、役割に応じたアクセス権限を設定しました。',
            '受信メールの振り分け、所有者情報の照会、社内文書をもとにしたスタッフへの回答など、定型的な事務作業を自動化しました。',
          ],
        },
        {
          label: '運用',
          items: [
            'Vercel と GitHub Actions で、ホスティング、デプロイ、ドメイン、DNS、リリースを管理しました。',
            'ほかの人が引き継げるように、テストとドキュメントを用意しました。',
          ],
        },
      ],
      tech: [
        'Python',
        'TypeScript',
        'Next.js',
        'React',
        'Node.js',
        'Tailwind CSS',
        'PostgreSQL',
        'Microsoft 365',
        'Microsoft Entra ID',
        'Microsoft Graph API',
        'OAuth 2.0',
        'Docker',
        'Vercel',
        'GitHub Actions',
      ],
      related: ['work-mnt-platform'],
    },
    {
      id: 'exp-feitian',
      dates: '2025年9月 – 12月',
      role: 'フルスタックエンジニア（インターン）',
      org: 'FEITIAN Technologies',
      orgLine: 'FEITIAN Technologies · 国際部 · 中国・北京',
      mark: {
        src: '/logos/feitian.png',
        width: 294,
        height: 72,
      },
      summary:
        'FIDO2 の耐量子計算機暗号（PQC）対応に向けて、3つのシステムの企画・開発・運用を担当しました。一般公開している WebAuthn 開発者向けプラットフォーム、Rust で実装したソフトウェア認証器、顧客向けデモサイトです。',
      groups: [
        {
          label: '担当業務',
          items: [
            'チームが使っていた外部ツールでは PQC の認証情報を表示できなかったため、WebAuthn/FIDO2 の開発者向けプラットフォームを開発しました。認証情報の登録と確認、サインイン、デバッグを一か所で行えます。',
            'Rust で CTAP2.1 認証器を実装し、Linux から仮想 USB セキュリティキーとして認識されるようにしました。これにより、ハードウェアの完成を待たずに、ブラウザや libfido2 で ML-DSA の認証情報を試せるようになりました。',
            '顧客がパスワードレス認証とセキュリティキーを自分で試せるデモサイトを作りました。',
            'ハードウェアとセキュリティのエンジニアと相談しながら、ツールの動作を実機に合わせました。',
          ],
        },
        {
          label: '運用',
          items: [
            'Docker を使い、Linux サーバーと Google Cloud Run にデプロイしました。テスト、ビルド、FIDO メタデータの毎日の更新は GitHub Actions で実行しています。',
            'インターンは2025年12月に終わりましたが、開発者向けプラットフォームとソフトウェア認証器は現在も保守しています。',
          ],
        },
      ],
      tech: [
        'Python',
        'Flask',
        'JavaScript',
        'HTML',
        'Rust',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Docker',
        'Google Cloud',
        'GitHub Actions',
        'WebAuthn / FIDO2',
        'CTAP2.1',
        'ML-DSA',
        'liboqs',
      ],
      related: ['work-authenticator', 'work-webauthn', 'work-demo'],
    },
  ],
  projects: [
    {
      id: 'work-mnt-platform',
      dates: '2026年8月 – 11月',
      title: 'MNT Realty プラットフォーム',
      summary:
        '不動産管理会社の公開ウェブサイト、居住者向けポータル、スタッフ向け管理コンソールを、1つの Next.js アプリケーションとして作りました。',
      primary: ['Next.js', 'TypeScript', 'React'],
      sections: [
        {
          label: '概要',
          text: 'MNT Realty のために作ったウェブサイトとオンラインサービスです。公開ウェブサイトは、管理の依頼を検討している方に向けたものです。ポータルでは、同社が管理するマンションの居住者がサインインして、お知らせの確認、共用施設の予約、書類のダウンロードができます。管理コンソールでは、スタッフがこれらをまとめて管理できます。',
        },
        {
          label: '仕組み',
          text: '3つのサイトは1つのビルドから作られ、それぞれ別のサブドメインで動きます。プロキシがサブドメインごとにページを振り分け、レイアウトとセッション Cookie もサイトごとに分かれています。公開ページは事前に、コンソールとポータルはリクエストごとに生成します。読み書きはすべて1つのデータストアのインターフェースを通るため、コンソールでの変更はすぐにポータルに反映されます。画面を変えずに、データストアを PostgreSQL に切り替えることもできます。',
        },
        {
          label: '技術的な課題',
          text: 'アクセス権限は1つの表で定義し、ナビゲーション、ページのアクセス制御、ファイルの配信がすべて同じ表を参照します。権限のないページは存在しないものとして扱い、ほかの役割で何が見られるかは分からないようにしています。データはマンションごとに分けています。会社情報、書類の手数料、共用施設の予約枠は、管理者が設定画面で編集でき、保存したどのバージョンにも戻せます。',
        },
      ],
      image: {
        src: '/projects/mnt-platform.webp',
        alt: '公開ウェブサイトのトップページ。バンクーバーの街並みの写真に「Your Properties, Our Passion」という見出し',
      },
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Node.js',
        'PostgreSQL',
        'Vitest',
        'Vercel',
        'GitHub Actions',
      ],
      status: 'ソースコードは MNT Realty に帰属し、公開していません。',
      links: [],
    },
    {
      id: 'work-webauthn',
      dates: '2025年9月 – 現在',
      title: 'WebAuthn 開発者向けプラットフォーム',
      maintained: true,
      summary:
        'FIDO2/WebAuthn の動作を試せる公開ツールです。耐量子計算機暗号（PQC）の一つである ML-DSA の認証情報にも対応しています。',
      primary: ['Python', 'Flask', 'JavaScript'],
      sections: [
        {
          label: '概要',
          text: 'FIDO2 を扱う開発者のための Flask アプリケーションです。チームが使っていた外部ツールでは PQC の認証情報を表示できなかったため、自分で作りました。実機または仮想の認証器での登録とサインイン、WebAuthn リクエストの JSON 編集、レスポンスのデコード、FIDO Alliance のメタデータサービスでの認証器の検索ができます。FEITIAN でのインターン中に作り始め、現在も保守しています。',
        },
        {
          label: '仕組み',
          text: 'タブは4つあります。シンプルなサインイン、リクエストを編集できる詳細モード、attestation オブジェクトや CBOR/CTAP 構造のエンコードとデコード、ルート証明書を検証するメタデータ検索です。サーバーでは、Yubico の python-fido2 ライブラリに liboqs で ML-DSA-44/65/87 を追加したものを使っています。セッションの保存領域は訪問者ごとに分け、14日間使われなければ削除します。',
        },
        {
          label: '技術的な課題',
          text: 'python-fido2 は耐量子計算機暗号に対応していなかったため、従来のアルゴリズムも引き続き使えるようにしながら、ML-DSA の COSE 識別子、鍵の処理、attestation の検証を追加しました。コンテナイメージに liboqs を含めたところ Cloud Run の起動が遅くなったため、liboqs は必要になってから初期化し、gunicorn は1ワーカーで動かしています。FIDO のメタデータは時間がたつと古くなるため、GitHub Actions が毎日スナップショットを検証し直し、コミットします。',
        },
      ],
      image: {
        src: '/projects/webauthn-platform.webp',
        alt: 'WebAuthn 開発者向けプラットフォームの「Advanced Authentication」タブと、登録の設定項目',
        scale: 1.765,
      },
      stack: [
        'Python',
        'Flask',
        'JavaScript',
        'Docker',
        'Google Cloud',
        'GitHub Actions',
        'python-fido2',
        'liboqs',
        'Jinja',
        'pytest',
        'Vitest',
      ],
      status:
        'webauthndev.com で公開し、FEITIAN の GitHub で保守しています。CI では、サーバー側の約120のテストファイルに加えて、フロントエンドと PQC のテストを実行しています。',
      links: [
        {
          label: 'webauthndev.com',
          href: 'https://webauthndev.com',
        },
        {
          label: 'リポジトリ',
          href: 'https://github.com/feitiantech/postquantum-webauthn-platform',
        },
      ],
    },
    {
      id: 'work-authenticator',
      dates: '2025年10月 – 現在',
      title: 'FIDO2 ソフトウェア認証器',
      maintained: true,
      summary:
        'ソフトウェアだけで動く CTAP2.1 セキュリティキーです。Linux から USB デバイスとして認識されるため、実機がなくても、耐量子計算機暗号の認証情報をブラウザで試せます。',
      primary: ['Rust', 'Linux'],
      sections: [
        {
          label: '概要',
          text: 'Rust で書いた、ソフトウェア版の FIDO2 セキュリティキーです。FEITIAN のエンジニアやパートナーが、ハードウェアの完成を待たずに、ML-DSA の認証情報を使うソフトウェアを開発・テストできるように作りました。最初は個人のリポジトリで開発し、その後 FEITIAN の GitHub に移して、現在も保守しています。',
        },
        {
          label: '仕組み',
          text: '中核部分では、Trussed フレームワークと littlefs2 のストレージを使い、CTAP2.1（認証情報の管理、PIN/UV プロトコル1と2、リセット）を実装しています。これを動かすプログラムが Linux の uhid で仮想 USB HID デバイスを作り、CTAPHID プロトコルで通信するため、Chrome・Firefox・libfido2 からは通常のセキュリティキーとして扱われます。ES256 と ML-DSA-44/65/87 に対応しています。小さなコマンドラインツールが付属し、バックグラウンドでも動かせます。',
        },
        {
          label: '技術的な課題',
          text: 'ブラウザはプロトコルに厳密に従うデバイスしか受け付けないため、Chrome や Firefox で使えるようにするには、HID 通信と CTAP のステートマシンを正確に実装する必要がありました。また、CTAP と COSE の構造は従来の鍵を前提に設計されており、耐量子計算機暗号の鍵はそのままでは収まりません。最初の版では C の FFI で liboqs を呼び出していましたが、その後、Rust で書かれた fips204 クレートに移行しました。秘密鍵は、破棄するときにゼロで上書きします。',
        },
      ],
      diagram: [
        { part: 'Chrome・Firefox・libfido2', note: '通常のセキュリティキーとして認識' },
        { part: '仮想 USB デバイス', note: 'Linux の uhid と CTAPHID' },
        { part: '認証器の本体', note: 'CTAP2.1 と ML-DSA を Rust で実装' },
      ],
      stack: ['Rust', 'Linux UHID', 'Trussed', 'littlefs2', 'CTAP2.1', 'fips204', 'liboqs', 'clap'],
      status:
        'Linux で動作し、開発者向けプラットフォームとあわせて使われています。現在も開発を続けており、CI では rustfmt、clippy、テストを実行しています。',
      links: [
        {
          label: 'リポジトリ',
          href: 'https://github.com/feitiantech/fidosoftwareauthenticator',
        },
      ],
    },
    {
      id: 'work-demo',
      dates: '2025年11月 – 12月',
      title: '認証デモプラットフォーム',
      summary:
        'FEITIAN の顧客が、パスワードレス認証と耐量子計算機暗号によるサインインを試せるデモサイトです。',
      primary: ['React', 'Python'],
      sections: [
        {
          label: '概要',
          text: 'FEITIAN の顧客と営業チームのためのデモです。開発者向けプラットフォームとは違い、FEITIAN の製品を検討している方に向けたものです。仕様書を読まなくても、セキュリティキーを登録してサインインし、耐量子計算機暗号による認証を確かめられます。',
        },
        {
          label: '仕組み',
          text: '認証サービスと ML-DSA への対応は開発者向けプラットフォームと共通で、フロントエンドは React で作りました。リクエストやレスポンスをそのまま見せるのではなく、画面の案内に沿って進められるようにしています。',
        },
      ],
      image: {
        src: '/projects/security-demo.webp',
        alt: '認証デモプラットフォームの「Info」ページ。パスワードとセキュリティキーの項目',
      },
      stack: ['React', 'JavaScript', 'Python', 'Flask', 'WebAuthn / FIDO2', 'ML-DSA', 'liboqs'],
      status:
        'demo.ftsafe.com で公開しています。ソースコードは FEITIAN に帰属し、公開していません。',
      links: [
        {
          label: 'demo.ftsafe.com',
          href: 'https://demo.ftsafe.com',
        },
      ],
    },
    {
      id: 'work-site',
      dates: '2025年2月 – 現在',
      title: '個人ポートフォリオサイト',
      summary:
        '英語と日本語で読める、このウェブサイトです。履歴書やカバーレターと同じ、小さなデザインシステムを使っています。',
      primary: ['Next.js', 'TypeScript'],
      sections: [
        {
          label: '概要',
          text: 'トップページと履歴書ページがあり、どちらも英語と日本語で読めます。デザインシステムは小さなもので、書体は1つ、アクセントカラーは1色、テーマはライトとダークの2つです。履歴書とカバーレターも同じデザインにそろえています。',
        },
        {
          label: '仕組み',
          text: 'Next.js の App Router が、型を付けた1つのコンテンツモデルから、両言語のページをビルド時に生成します。トップページの構造は両言語とも同じで、違うのは文章だけです。Tailwind には値を直接書かず、デザインシステムのトークンを参照させています。フォントの Albert Sans は、next/font でこのサイトから配信しています。日本から初めてアクセスした方には日本語で、次回からは最後に使った言語で表示します。',
        },
        {
          label: '主な機能',
          text: '制作物を最初に画像付きで並べ、詳細はその場で開きます。言語の切り替え、テーマの切り替え（システム・ライト・ダーク）、Formspree で送信する問い合わせフォームがあります。JavaScript がなくてもページは表示され、リンクも使えます。端末で動きを減らす設定にしている場合は、アニメーションを表示しません。',
        },
      ],
      image: {
        src: '/projects/portfolio.webp',
        alt: 'rainzhang.me のトップページ。「Hello, I’m Rain Zhang.」という見出しと、制作物の一覧の始まり',
      },
      stack: [
        'Next.js',
        'TypeScript',
        'React',
        'Tailwind CSS',
        'Playwright',
        'Vitest',
        'Vercel',
        'GitHub Actions',
      ],
      status:
        'rainzhang.me で公開しています。CI では、Vitest のユニットテストに加えて、Playwright の E2E テストを Chromium・Firefox・WebKit と iPhone のエミュレーションで実行しています。',
      links: [
        {
          label: 'rainzhang.me',
          href: 'https://rainzhang.me',
        },
        {
          label: 'リポジトリ',
          href: 'https://github.com/rainzhang05/rainzhang05.github.io',
        },
      ],
    },
    {
      id: 'work-travel',
      dates: '2025年1月 – 4月',
      title: 'Travel Advisor',
      summary:
        '授業の課題として、クラスメイト3人と作った旅行計画アプリです。パスポートとビザをもとに行き先を提案し、ホテル、レストラン、日程をまとめます。',
      primary: ['React', 'Tailwind CSS'],
      sections: [
        {
          label: '概要',
          text: 'CMPT 276 のグループ課題です。簡単な質問に答えるか行き先を選び、日付を決めると、ホテル、レストラン、観光地、日ごとの予定が表示されます。追加の質問にはチャットが答えます。',
        },
        {
          label: '担当した部分',
          text: 'React と Tailwind のフロントエンド、パスポートとビザの情報をもとに OpenAI が行き先を提案するフォーム、日付の入力と検証、チャット機能を担当しました。Tripadvisor API に接続する Express のサービスは、チームメイトが書きました。',
        },
        {
          label: '振り返り',
          text: 'OpenAI の API をブラウザから直接呼び出しています。今作り直すなら、この呼び出しはバックエンドに移します。',
        },
      ],
      image: {
        src: '/projects/travel-advisor.webp',
        alt: 'Travel Advisor のスタート画面。短い紹介文と「Start Your Journey」ボタン',
      },
      stack: [
        'React',
        'JavaScript',
        'Tailwind CSS',
        'Vite',
        'OpenAI API',
        'Tripadvisor API',
        'Cypress',
        'Vercel',
      ],
      status: '2025年4月に完成し、現在も公開しています。',
      links: [
        {
          label: 'travel-advisor-project.vercel.app',
          href: 'https://travel-advisor-project.vercel.app',
        },
        {
          label: 'リポジトリ',
          href: 'https://github.com/f4ncy1zach/travel-advisor',
        },
      ],
    },
  ],
  education: {
    dates: '2023年9月 – 2027年12月',
    school: 'サイモンフレーザー大学',
    mark: {
      src: '/logos/sfu.png',
      width: 144,
      height: 72,
    },
    meta: 'コンピュータサイエンス専攻（学士課程） · カナダ・バンクーバー · 2027年12月卒業見込み',
    detail:
      '累積 GPA 3.44 / 4.33。2024年秋学期と2025年夏学期に、成績優秀者（Dean’s Honour Roll）に選ばれました。',
  },
  skills: [
    {
      label: 'プログラミング言語',
      items: ['Python', 'TypeScript', 'JavaScript', 'Rust', 'C', 'C++', 'Java'],
    },
    {
      label: 'Web',
      items: ['React', 'Next.js', 'Node.js', 'Flask', 'Tailwind CSS', 'HTML', 'CSS', 'PostgreSQL'],
    },
    {
      label: 'インフラ・ツール',
      items: [
        'Docker',
        'Google Cloud',
        'Vercel',
        'GitHub Actions',
        'Git',
        'GitHub',
        'Linux',
        'WebAuthn / FIDO2',
        'Microsoft 365',
        'Microsoft Entra ID',
      ],
    },
  ],
  contact: {
    lead: '採用のご相談や制作物へのご質問など、ご連絡いただけるとうれしいです。',
    copy: 'コピー',
    copied: 'メールアドレスをコピーしました',
    channels: {
      email: 'メール',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      form: 'フォーム',
    },
    form: {
      name: 'お名前',
      email: 'メールアドレス',
      message: 'メッセージ',
      submit: '送信',
      sending: '送信中',
      sentTitle: '送信しました。',
      sentBody: 'ありがとうございます。できるだけ早くお返事します。',
      another: '別のメッセージを送る',
      required: '入力してください。',
      invalidEmail: 'メールアドレスの形式をご確認ください。',
      failed: '送信できませんでした。もう一度お試しいただくか、直接メールをお送りください。',
    },
  },
  footer: {
    tagline: 'バンクーバーでコンピュータサイエンスを学ぶ、フルスタックエンジニアです。',
    navigate: 'サイト内',
    elsewhere: 'リンク',
    backToTop: '先頭へ戻る',
    credit: 'デザイン・開発：Rain Zhang',
    links: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/rainzhang05',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rainzhang05',
        external: true,
      },
      {
        id: 'resume',
        label: '履歴書',
        href: '/ja/resume',
      },
    ],
  },
};
