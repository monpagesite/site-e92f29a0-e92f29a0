export const siteContent = {
  meta: {
    title: '旅 — あなただけの特別な旅を',
    description: 'ありきたりのパッケージツアーではなく、お客様一人ひとりの希望と予算に合わせた、記憶に残る旅をデザインする完全カスタマイズ型の旅行代理店です。',
  },
  
  header: {
    logo: '旅',
    nav: [
      { label: '旅のご提案', href: '#services' },
      { label: 'デスティネーション', href: '#destinations' },
      { label: 'お客様の声', href: '#testimonials' },
      { label: 'ご相談の流れ', href: '#process' },
    ],
    cta: 'ご相談予約',
  },
  
  hero: {
    badge: '完全カスタマイズ型の旅行提案',
    headline: {
      line1: 'あなただけの物語になる、',
      line2: '特別な旅を',
      accentWord: '特別な',
    },
    subtext: 'ありきたりのパッケージツアーではなく、お客様一人ひとりの希望と予算に合わせた、記憶に残る旅をデザインいたします。',
    cta: {
      primary: '旅の相談を予約する',
      secondary: '人気デスティネーションを見る',
    },
    badge2: '24時間日本語サポート',
    imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80',
    imageAlt: '美しい海岸線の夕暮れの風景',
  },
  
  trust: {
    overline: '信頼の実績',
    stats: [
      {
        icon: 'Award',
        number: '1,200+',
        label: '件の旅行実績',
      },
      {
        icon: 'Users',
        number: '92%',
        label: 'リピート率',
      },
      {
        icon: 'Star',
        number: '4.9',
        sublabel: '/ 5',
        label: '満足度',
      },
    ],
  },
  
  services: {
    overline: 'サービス',
    headline: 'お客様だけの旅を、\n一から創造します',
    subtext: '型にはまったツアーではなく、お客様の想いやご希望を丁寧にヒアリングし、世界中のネットワークを活かして最適なプランをご提案いたします。',
    features: [
      {
        icon: 'Compass',
        title: '完全オーダーメイド旅行',
        description: '目的地、予算、日程、ご興味に合わせて、お客様専用の旅程を一から組み立てます。現地の隠れた名所や特別な体験もご提案可能です。',
      },
      {
        icon: 'Users',
        title: '専属トラベルコンシェルジュ',
        description: '経験豊富なコンシェルジュが、ご相談から帰国後のフォローまで一貫してサポート。旅行中も24時間日本語対応で安心です。',
      },
      {
        icon: 'Globe',
        title: 'グローバルネットワーク',
        description: '世界各国の厳選されたホテル、レストラン、ガイドと提携。現地ならではの特別な体験や限定アクセスをご提供します。',
      },
      {
        icon: 'Shield',
        title: '安心の旅行保険・サポート',
        description: '万が一のトラブルにも迅速対応。包括的な旅行保険のご案内から、現地での緊急サポートまで、安心してお任せください。',
      },
      {
        icon: 'CalendarCheck',
        title: '柔軟な日程調整',
        description: '出発直前の変更やキャンセルにも可能な限り対応。ビジネス出張との組み合わせや、段階的な予約も承ります。',
      },
      {
        icon: 'Heart',
        title: '特別な記念日演出',
        description: 'ハネムーン、記念日、プロポーズなど、大切な瞬間を忘れられない思い出に。サプライズの演出もお手伝いします。',
      },
    ],
  },
  
  destinations: {
    overline: '人気デスティネーション',
    headline: '世界中の美しい場所へ',
    subtext: 'ヨーロッパの古都から南国のリゾート、アジアの秘境まで、あらゆる目的地に対応いたします。',
    places: [
      {
        name: 'サントリーニ島',
        country: 'ギリシャ',
        imageUrl: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1600&q=80',
        description: '白壁と青いドームの絶景',
        tags: ['ハネムーン', 'リゾート', '絶景'],
      },
      {
        name: '京都',
        country: '日本',
        imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80',
        description: '伝統と風情の古都',
        tags: ['文化', '歴史', '癒し'],
      },
      {
        name: 'モルディブ',
        country: 'インド洋',
        imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80',
        description: '極上の水上ヴィラ体験',
        tags: ['ハネムーン', 'ビーチ', 'ラグジュアリー'],
      },
      {
        name: 'パリ',
        country: 'フランス',
        imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80',
        description: '芸術と美食の都',
        tags: ['文化', 'グルメ', 'ショッピング'],
      },
      {
        name: 'バリ島',
        country: 'インドネシア',
        imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80',
        description: '神々の島で癒しの時間',
        tags: ['リゾート', 'スパ', '自然'],
      },
      {
        name: 'ドバイ',
        country: 'アラブ首長国連邦',
        imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80',
        description: '未来都市の贅沢体験',
        tags: ['ラグジュアリー', 'ショッピング', '観光'],
      },
    ],
  },
  
  testimonials: {
    overline: 'お客様の声',
    headline: '忘れられない旅の思い出',
    featured: {
      quote: '新婚旅行でモルディブを提案していただきました。水上ヴィラでのサンセットディナー、シュノーケリングツアー、スパ体験まで、すべてが完璧でした。特に、サプライズで用意してくださったビーチでのプライベートディナーは一生の思い出です。細かい希望まで丁寧に聞いてくださり、本当に感謝しています。',
      author: '田中 美咲様',
      role: 'モルディブ新婚旅行',
      imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
    },
    list: [
      {
        quote: '60歳の記念にヨーロッパ周遊を相談しました。体力的な不安もありましたが、無理のない日程と移動手段を提案してくださり、パリ、ローマ、バルセロナを満喫できました。',
        author: '佐藤 健一様',
        role: 'ヨーロッパ3都市周遊',
      },
      {
        quote: '家族4人でのバリ旅行。子供たちの年齢に合わせたアクティビティを組み込んでいただき、両親も子供たちも大満足の旅になりました。現地サポートも心強かったです。',
        author: '鈴木 由美様',
        role: 'バリ島ファミリー旅行',
      },
      {
        quote: '出張のついでにパリ観光を希望したところ、限られた時間で効率的に回れるプランを作成してくださいました。ビジネスと観光の両立が完璧でした。',
        author: '山田 大輔様',
        role: 'パリ出張＋観光',
      },
      {
        quote: '初めての海外一人旅で不安でしたが、安全面に配慮しつつ、現地の文化を深く体験できるプランを提案していただきました。京都での特別な茶道体験が忘れられません。',
        author: '高橋 麻衣様',
        role: '京都文化体験ツアー',
      },
    ],
  },
  
  process: {
    overline: 'ご相談の流れ',
    headline: '理想の旅まで、\n４つのステップ',
    subtext: 'ご相談から帰国まで、専属コンシェルジュが丁寧にサポートいたします。',
    steps: [
      {
        number: '01',
        title: '無料相談',
        description: 'お電話、メール、またはWhatsAppにて、ご希望やご予算を気軽にお聞かせください。対面でのご相談も可能です。',
        icon: 'MessageCircle',
      },
      {
        number: '02',
        title: 'プラン提案',
        description: 'お客様のご要望を基に、専属コンシェルジュが最適な旅程をデザイン。複数のプランから選択いただけます。',
        icon: 'FileText',
      },
      {
        number: '03',
        title: '詳細調整・予約',
        description: 'プランの細部を一緒に調整し、ご納得いただいた上で航空券・ホテル・アクティビティを手配いたします。',
        icon: 'CheckCircle',
      },
      {
        number: '04',
        title: '旅行・帰国後フォロー',
        description: '旅行中は24時間日本語サポート。帰国後もフィードバックを伺い、次回の旅のご提案をさせていただきます。',
        icon: 'Plane',
      },
    ],
  },
  
  cta: {
    overline: '今すぐ相談する',
    headline: 'あなたの理想の旅を\n教えてください',
    subtext: '無料相談は24時間受付中。WhatsApp、お電話、メールでお気軽にお問い合わせください。',
    buttons: {
      primary: 'WhatsAppで相談',
      secondary: 'お電話で相談',
    },
    contact: {
      whatsapp: '+81-90-1234-5678',
      phone: '0120-123-456',
      email: 'info@tabi-concierge.jp',
    },
    hours: '受付時間：平日 9:00-19:00 / 土日祝 10:00-18:00',
  },
  
  footer: {
    logo: '旅',
    tagline: 'あなただけの特別な旅を',
    about: 'お客様一人ひとりの想いを大切に、世界中のネットワークを活かして最高の旅をデザインする旅行代理店です。',
    sections: [
      {
        title: 'サービス',
        links: [
          { label: 'オーダーメイド旅行', href: '#services' },
          { label: '専属コンシェルジュ', href: '#services' },
          { label: '24時間サポート', href: '#services' },
          { label: '特別記念日演出', href: '#services' },
        ],
      },
      {
        title: '人気の目的地',
        links: [
          { label: 'サントリーニ島', href: '#destinations' },
          { label: 'モルディブ', href: '#destinations' },
          { label: 'パリ', href: '#destinations' },
          { label: 'バリ島', href: '#destinations' },
        ],
      },
      {
        title: '会社情報',
        links: [
          { label: 'お客様の声', href: '#testimonials' },
          { label: 'ご相談の流れ', href: '#process' },
          { label: '旅行業約款', href: '#' },
          { label: 'プライバシーポリシー', href: '#' },
        ],
      },
    ],
    social: [
      { icon: 'Instagram', href: '#', label: 'Instagram' },
      { icon: 'Facebook', href: '#', label: 'Facebook' },
      { icon: 'Twitter', href: '#', label: 'Twitter' },
    ],
    copyright: '© 2024 旅. All rights reserved.',
    license: '観光庁長官登録旅行業第1234号',
  },
} as const;

export type SiteContent = typeof siteContent;
