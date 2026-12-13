# TaskFlow

Node.js ve Express ile yazılmış görev ve proje yönetim REST API'si. Node.js Backend Programlama eğitimi bitirme projesidir.

## Gereksinimler

- Node.js 18 veya üzeri
- npm

## Kurulum

```bash
git clone <repo-adresi>
cd taskflow
npm install
npm start
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde açılır. Farklı port için:

```bash
PORT=4000 npm start
```

Geliştirme sırasında dosya değişikliklerinde otomatik yeniden başlatmak için `npm run dev` kullanılabilir.

## Klasör Yapısı

```
taskflow
├── server.js
├── package.json
└── src
    ├── controllers
    ├── data
    ├── middleware
    ├── routes
    └── utils
```

Görevler `src/data/tasks.json` dosyasında tutulur. İstekler `logs/requests.log` dosyasına ve konsola yazılır.

## Görev Modeli

| Alan | Açıklama |
|------|----------|
| id | Otomatik artan numara |
| title | Başlık (en az 3 karakter) |
| description | Açıklama |
| status | `pending`, `in-progress`, `completed` (varsayılan `pending`) |
| priority | `low`, `medium`, `high` |
| assignee | Görevin atandığı kişi |
| createdAt / updatedAt | Oluşturma ve güncelleme zamanı |

## Endpointler

### Görevler

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | /tasks | Yeni görev oluşturur |
| GET | /tasks | Tüm görevleri listeler |
| GET | /tasks/:id | Görev detayını getirir |
| PUT | /tasks/:id | Görevi günceller |
| DELETE | /tasks/:id | Görevi siler |

### Ek özellikler

| Endpoint | Açıklama |
|----------|----------|
| GET /tasks?status=completed | Duruma göre filtreleme |
| GET /tasks?priority=high | Önceliğe göre filtreleme |
| GET /tasks?sort=createdAt | Sıralama (`-createdAt` ile ters sıra) |
| GET /tasks?page=1&limit=10 | Sayfalama |
| GET /tasks/search?keyword=backend | Başlık ve açıklamada arama |
| GET /tasks/assignee/musa | Kişiye göre listeleme |
| GET /reports/completed | Tamamlanan görev sayısı |
| GET /reports/pending | Bekleyen görev sayısı |
| GET /reports/summary | Genel özet |

## Örnek İstek

```http
POST /tasks
Content-Type: application/json

{
  "title": "Login sayfasını yaz",
  "description": "JWT ile giriş akışı eklenecek",
  "priority": "high",
  "assignee": "musa"
}
```

Geçersiz veri gönderilirse API `400 Bad Request` ve hata listesi döner. Bulunamayan görev için `404` döner.

## Postman ile Test

1. Sunucuyu `npm start` ile başlatın.
2. Postman'de yeni bir koleksiyon açın, base URL olarak `http://localhost:3000` kullanın.
3. POST, GET (liste), GET (detay), PUT ve DELETE isteklerini sırayla deneyin.
4. Body gönderen isteklerde `raw` + `JSON` seçmeyi unutmayın.

1. Sunucuyu `npm start` ile başlatın.
2. Postman'de yeni bir koleksiyon açın, base URL olarak `http://localhost:3000` kullanın.
3. POST, GET (liste), GET (detay), PUT ve DELETE isteklerini sırayla deneyin.
4. Body gönderen isteklerde `raw` + `JSON` seçmeyi unutmayın.
