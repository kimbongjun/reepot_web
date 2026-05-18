import mysql from 'mysql2/promise'
import * as dotenv from 'dotenv'
dotenv.config()

const contentItems = [
  { page_key: 'home.hero.label',       value: 'Auto Derm® Technology', type: 'text' },
  { page_key: 'home.hero.title',       value: 'reepot',                type: 'text' },
  { page_key: 'home.hero.subtitle',    value: '실시간 영상 인식 기반 Auto Derm 기술로 정밀한 레이저 치료를 제공합니다.', type: 'text' },
  { page_key: 'home.hero.cta',         value: '문의하기',              type: 'text' },
  { page_key: 'home.hero.image',       value: '',                      type: 'image' },
  { page_key: 'home.features.label',   value: 'Features',              type: 'text' },
  { page_key: 'home.features.title',   value: '주요 특징',             type: 'text' },
  { page_key: 'home.features.subtitle',value: 'reepot의 핵심 기술과 특징을 소개합니다.', type: 'text' },
  { page_key: 'home.feature1.title',   value: 'Auto Derm®',            type: 'text' },
  { page_key: 'home.feature1.desc',    value: '실시간 피부 영상 분석을 통해 타깃 부위를 자동으로 식별합니다.', type: 'text' },
  { page_key: 'home.feature2.title',   value: 'CPTL 특허 기술',        type: 'text' },
  { page_key: 'home.feature2.desc',    value: '특허 받은 냉각 기술로 시술 중 통증을 최소화합니다.', type: 'text' },
  { page_key: 'home.feature3.title',   value: '4가지 모드',             type: 'text' },
  { page_key: 'home.feature3.desc',    value: 'Single, Multiple, AutoDerm, Semi Auto 모드로 다양한 시술이 가능합니다.', type: 'text' },
  { page_key: 'about.title',           value: '브랜드 소개',            type: 'text' },
  { page_key: 'about.body',            value: '<p>reepot은 레이저 의료기기 전문 브랜드입니다.</p>', type: 'html' },
  { page_key: 'seo.home.title',        value: 'reepot',                type: 'text' },
  { page_key: 'seo.home.description',  value: 'reepot 공식 사이트 — Auto Derm® 레이저 의료기기', type: 'text' },
  { page_key: 'seo.about.title',       value: '소개 | reepot',         type: 'text' },
]

async function seed() {
  const db = await mysql.createConnection({
    host:     process.env.DATABASE_HOST,
    port:     Number(process.env.DATABASE_PORT),
    user:     process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  })

  for (const item of contentItems) {
    await db.execute(
      'INSERT INTO contents (page_key, value, type) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)',
      [item.page_key, item.value, item.type],
    )
  }

  console.log(`${contentItems.length}개 콘텐츠 항목 시드 완료`)
  await db.end()
}
seed()
