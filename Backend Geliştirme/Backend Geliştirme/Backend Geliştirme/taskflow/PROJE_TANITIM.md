# TaskFlow – Proje Tanıtım Dokümanı

## Amaç

TaskFlow, bir yazılım ekibinin görevlerini, bu görevlerin kime ait olduğunu ve hangi aşamada olduğunu takip edebilmesi için geliştirilmiş bir REST API'dir. Proje, Node.js Backend Programlama eğitimi kapsamında öğrenilen Node.js, Express.js, routing, middleware ve CRUD konularını uygulamalı olarak göstermek için hazırlanmıştır.

## Senaryo

Bir yazılım şirketi, ekip içindeki işlerin dağınık şekilde yürüdüğünü ve kimin neyle ilgilendiğini takip etmekte zorlandığını fark ediyor. Çözüm olarak görevlerin tek bir yerde oluşturulduğu, çalışanlara atandığı, durumlarının ve önceliklerinin güncellenebildiği bir sistem isteniyor. TaskFlow bu ihtiyacı karşılayan arka uç servisidir.

## Sistem Özellikleri

- Görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme
- Görevleri çalışanlara atama
- Durum takibi: bekliyor, devam ediyor, tamamlandı
- Öncelik yönetimi: düşük, orta, yüksek
- Logger middleware ile tüm isteklerin method, endpoint ve zaman bilgisiyle kaydı
- Filtreleme, arama, sıralama ve sayfalama
- Validation middleware ile gelen verinin kontrolü
- Raporlama uçları: tamamlanan, bekleyen ve genel özet

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JSON dosyası ile veri saklama

## Mimari

Proje route, controller ve middleware katmanlarına ayrılmıştır. Route dosyaları istekleri ilgili controller fonksiyonlarına yönlendirir. Controller'lar iş mantığını yürütür, veri okuma ve yazma işi `utils/store.js` üzerinden yapılır. Logger, validation ve hata yakalama işlemleri middleware olarak yazılmıştır.

## Veri Modeli

Her görev; `id`, `title`, `description`, `status`, `priority`, `assignee`, `createdAt` ve `updatedAt` alanlarından oluşur. Ayrıntılı alan açıklamaları README dosyasındadır.
