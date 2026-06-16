  
PRODUCT REQUIREMENTS DOCUMENT

Odama Internal Tool

Platform manajemen kerja harian untuk tim Odama Studio

| Versi 1.1 \~ Draft | Tanggal 12 Juni 2026 \[UPDATE VERSION\] |
| :---- | :---- |
| Tim **Odama Studio** | Status **In review** |

Catatan: Teks bertanda **\[BARU\]** adalah konten yang ditambahkan pada versi 1.1 berdasarkan hasil sesi klarifikasi.

# **1\. Summary**

Odama Studio adalah creative agency dengan \+-20 member yang bergerak di bidang UI/UX design, branding, dan development. Saat ini tim menggunakan dua tools terpisah untuk operasional harian: Slack untuk daily standup dan Notion untuk manajemen task serta dokumentasi project.

Fragmentasi tools ini menciptakan empat masalah nyata:

* Daily standup terlalu manual dan tidak terstruktur, PM kesulitan mendapatkan gambaran yang konsisten dari \+-20 member & HR-Desainer melakukan tracking KPI & OKR secara manual

* PM tidak memiliki visibility real-time terhadap progress per member tanpa harus aktif bertanya

* Todo list di Notion kurang actionable untuk desainer dan developer di level hari per hari

* Member harus berpindah-pindah antar tools untuk menyelesaikan workflow dasar

Odama Internal Tool adalah platform manajemen kerja harian yang menggantikan Slack dan Notion untuk use case internal. Satu tempat untuk check-in harian, manajemen task, dan visibility progress tim, dirancang khusus untuk ritme kerja creative agency.

# **2\. Latar belakang & masalah**

## **2.1 Kondisi saat ini**

| Tools aktif | Slack (standup) \+ Notion (task, dokumentasi, member info) |
| :---- | :---- |
| Jumlah member | \+-20 orang, Desainer, Developer, Project Manager |
| Ritme kerja | Project-based; satu member bisa terlibat di beberapa project sekaligus |

## **2.2 Pain points yang terdokumentasi**

* ### Daily standup tidak terstruktur   Update harian di Slack berbentuk free-text. PM-HR harus membaca puluhan pesan untuk mendapatkan gambaran tim, tanpa cara mudah untuk filter mana yang blocked atau butuh perhatian dan mana member yang masih punya free time.

* ### Visibility terbatas untuk PM   Tidak ada dashboard terpusat untuk melihat workload per member secara real-time. PM harus aktif bertanya atau membuka Notion satu per satu untuk tahu status project.

* ### Todo list kurang actionable   Task di Notion terasa seperti dokumentasi, bukan alat kerja harian. Tidak ada cara mudah untuk member melihat "apa yang harus aku kerjakan hari ini" dalam satu tampilan.

* ### Tool fragmentation   Member harus aktif di minimal dua platform (Slack \+ Notion) untuk menyelesaikan workflow dasar setiap hari. Setiap tambahan tool meningkatkan kognitif load dan menurunkan konsistensi penggunaan.

# **3\. Tujuan produk**

## **3.1 Tujuan utama**

* Menggantikan Slack dan Notion sebagai tools operasional harian, bukan terintegrasi, melainkan menjadi satu platform tunggal

* Memberikan PM visibility real-time terhadap status tim tanpa harus bertanya aktif

* Membuat check-in harian semudah dan secepat mungkin untuk semua \+-20 member

* Memberikan desainer dan developer todo list yang jelas dan actionable setiap pagi

## **3.2 Non-goals (sengaja dikecualikan)**

* Fitur chat atau messaging, produk ini bukan pengganti komunikasi real-time

* Dokumentasi panjang per project, wiki, design system docs, atau catatan meeting; yang tersedia hanya initial brief terstruktur per project

* Time tracking atau billing, Mungkin ini akan make sense setelah MVP tervalidasi

* Integrasi ke tools eksternal (Slack API, Notion API) dalam jangka pendek

* Dashboard untuk owner atau C-level, bukan target user di MVP

# **4\. Target user & roles**

## **4.1 Deskripsi per role**

| Role | Jumlah | Kebutuhan utama |
| :---- | :---- | :---- |
| Project Manager | 1–3 orang | Membuat & assign task, monitor progress semua member, membaca ringkasan daily check-in, mengelola project dan member |
| Desainer | \~19 orang | Melihat todo list harian, mengisi daily check-in, mengupdate status task, melihat progress orang lain di project yang sama |
| Developer | \~3 orang | Sama dengan desainer, ditambah konteks teknikal per task dan kemampuan melihat dependency antar task design-dev |

## **4.2 Karakteristik pengguna**

* Semua member menggunakan tool ini setiap hari kerja, bukan occasional use

* Mobile-friendly wajib: check-in harus bisa dilakukan dari smartphone

* Interaksi harian harus bisa diselesaikan dalam kurang dari 2 menit per member

* Standar desain internal tinggi, sebagai creative agency, kualitas UI adalah ekspektasi minimal

# **5\. Scope & constraints**

## **5.1 Batasan fitur per fase**

| Kategori | Termasuk (MVP) | Dikecualikan |
| :---- | :---- | :---- |
| Check-in harian | Form terstruktur (sedang kerjakan apa, ada blocker, estimasi selesai)\[BARU\] Window jam 08.00–11.00 WIB; reset midnight; opsi lembur weekend; backfill hingga 3 bulan | Reminder otomatis, history analytics, mood tracking |
| Task management | Buat, assign, update status task; brief per task; deadline & prioritas | Sub-task, dependency graph, Gantt chart |
| Project dashboard | List project, assign member, status progress per project | Dokumentasi project, attachment file besar |
| Team visibility | Workload per member, status check-in hari ini | Laporan kinerja, evaluasi performa |
| Notifikasi | **\[BARU\]** In-app notification saja (MVP) | Email notification → Fase 2 |
| Komunikasi | \- | Tidak ada fitur chat, comment, atau @mention |

## **5.2 Constraints teknis**

* Web-first, mobile sebagai secondary (responsive, bukan native app)

* Authentication menggunakan email \+ password; SSO domain Odama di Fase 2

* Data harus bisa di-export (CSV minimum) untuk keperluan backup atau audit

* Dibangun untuk skala \+-20 member dengan ruang tumbuh

# **6\. User stories**

## **6.1 Project Manager**

| ID | User Story | Acceptance Criteria | Prioritas |
| :---- | :---- | :---- | :---- |
| PM-01 | Sebagai PM, aku ingin membuat task baru dan mengassign ke satu atau beberapa member | Task tersimpan dan muncul di todo list member yang di-assign pada hari yang ditentukan | MVP |
| PM-02 | Sebagai PM, aku ingin melihat status semua task per project dalam satu tampilan | Dashboard menampilkan task grouped by status (todo/in progress/done/blocked) per project. Mungkin bisa di show via kanban view/timeline view | MVP |
| PM-03 | Sebagai PM, aku ingin membaca ringkasan daily check-in semua member setiap pagi | Halaman summary menampilkan check-in hari ini per member (teks lengkap); yang belum mengisi terlihat jelas | MVP |
| PM-04 | Sebagai PM, aku ingin membuat project baru dan menambahkan member ke dalamnya | PM bisa create project dengan nama, deskripsi singkat, dan assign member dari daftar tim | MVP |
| PM-05 | Sebagai PM, aku ingin melihat beban kerja per member lintas project | Team overview menampilkan jumlah task aktif per member; PM bisa lihat siapa yang overload | MVP |
| PM-06 | Sebagai PM, aku ingin set deadline dan prioritas per task | Setiap task memiliki field deadline (tanggal) dan prioritas (low/medium/high) | MVP |
| PM-07 | Sebagai PM, aku ingin mendapat notifikasi jika ada task yang melewati deadline | System mengirim notifikasi in-app saat task belum done melewati deadline yang ditetapkan | Fase 2 |
| PM-08 | Sebagai PM, aku ingin export laporan progress mingguan ke CSV | PM bisa download ringkasan task per member per minggu dalam format CSV | Nice to have |

## **6.2 Desainer**

| ID | User Story | Acceptance Criteria | Prioritas |
| :---- | :---- | :---- | :---- |
| DS-01 | Sebagai desainer, aku ingin melihat todo list harianku yang sudah di-assign PM saat pertama kali buka app | Home menampilkan task hari ini secara default; tidak perlu navigasi tambahan | MVP |
| DS-02 | Sebagai desainer, aku ingin mengisi daily check-in dengan cepat (sedang kerjakan apa, ada blocker atau tidak) | Form check-in bisa diselesaikan dalam kurang dari 2 menit; muncul sebagai prompt jika belum diisi | MVP |
| DS-03 | Sebagai desainer, aku ingin mengubah status task (to-do → in progress → In review) dengan satu klik atau tap | Status bisa diubah langsung dari list tanpa membuka halaman detail task | MVP |
| DS-04 | Sebagai desainer, aku ingin melihat brief atau konteks per task yang ditulis PM | Setiap task memiliki halaman detail dengan field deskripsi yang bisa diisi PM saat membuat task | MVP |
| DS-05 | Sebagai desainer, aku ingin menandai task sebagai blocked dan menulis alasannya | Task bisa diberi status 'blocked' dengan field notes wajib; PM langsung bisa melihatnya di dashboard | Fase 2 |
| DS-06 | Sebagai desainer, aku ingin melihat task dari beberapa project sekaligus dalam satu tampilan | Halaman My Tasks menampilkan semua task aktif lintas project dengan filter per project | Fase 2 |
| DS-07 | Sebagai desainer, aku ingin attach link Figma atau aset ke dalam task | Field link tersedia di task detail; semua format URL diterima | Nice to have |

## **6.3 Developer**

| ID | User Story | Acceptance Criteria | Prioritas |
| :---- | :---- | :---- | :---- |
| DV-01 | Sebagai developer, aku ingin melihat task harianku lengkap dengan konteks teknikal yang ditulis PM | Task detail memiliki field khusus untuk spesifikasi teknikal (hanya visible untuk developer & PM) | MVP |
| DV-02 | Sebagai developer, aku ingin mengisi daily check-in seperti desainer, dengan tambahan field untuk estimasi selesai | Form check-in developer memiliki field tambahan: estimasi selesai task hari ini (waktu atau persentase) | MVP |
| DV-03 | Sebagai developer, aku ingin mengubah status task dan menambah catatan singkat per update | Di task detail, developer bisa tambah notes singkat setiap kali update status (opsional, bukan wajib) | MVP |
| DV-04 | Sebagai developer, aku ingin melihat task yang sedang dikerjakan desainer di project yang sama | Project view (read-only) menampilkan semua task di project tersebut, termasuk milik member lain | MVP |
| DV-05 | Sebagai developer, aku ingin attach link repo atau PR ke dalam task | Field link tersedia di task detail; semua format URL diterima | Fase 2 |
| DV-06 | Sebagai developer, aku ingin mendapat notifikasi ketika task desain yang jadi dependency-ku sudah done | System mengirim notifikasi in-app saat task yang di-watch berubah status ke done | Nice to have |

# **7\. Information architecture**

## **7.1 Struktur halaman**

| Halaman | Route | Akses | Fitur utama |
| :---- | :---- | :---- | :---- |
| Login | /login | Semua | Autentikasi email \+ password; redirect ke home setelah login |
| Home / Today | /home | Semua | Todo list hari ini \+ status check-in; entry point utama |
| Daily check-in | /checkin | Semua | **\[BARU\]** Form check-in harian; muncul sebagai prompt di Home jika belum diisi. Window 08.00–11.00 WIB. Ada opsi lembur untuk weekend. Backfill tersedia hingga 3 bulan ke belakang. bakal ada floating btn buat quick action isi daily check inTime annotation via floating btn : \- Green btn : jam sudah memenuhi 8 jam\- Red : belum isi daily standup\- Yellow : masi punya waktu luang \>8jam |
| Profil | /profile | Semua | Nama, foto, role, ganti password |
| PM Dashboard | /dashboard | PM only | Overview check-in tim (teks lengkap per member), blocked tasks, workload per member |
| Projects list | /projects | PM only | Daftar semua project aktif; buat project baru |
| Project detail | /projects/:id | PM only | Kanban/list task per member; create & assign task; set prioritas & deadline |
| Team overview | /team | PM only | Status \+-20 member; check-in harian; workload lintas project |
| My tasks | /tasks | Member | Semua task yang di-assign; filter by project & status |
| Task detail | /tasks/:id | Member | Brief dari PM, status, notes, link attachment |
| Project view | /projects/:id/view | Member | Tampilan read-only project; lihat task semua member di project yang sama |

## **7.2 Navigasi sidebar per role**

### Semua role

* Home / Today — entry point, todo list \+ check-in

* Daily check-in — shortcut; badge muncul jika belum diisi hari ini

* Profil — settings akun

### Tambahan untuk PM

* Dashboard — overview tim harian

* Projects — kelola project & task

* Team — status & workload member

### Tambahan untuk Desainer & Developer

* My tasks — semua task yang di-assign

* Projects (read-only) — lihat progress tim di project yang sama

# **8\. Functional requirements**

## **8.1 Autentikasi**

* Login menggunakan email dan password

* Session persisten — member tidak perlu login ulang setiap hari

* Role (PM / Desainer / Developer) ditentukan saat akun dibuat oleh admin

* Halaman dan navigasi menyesuaikan role secara otomatis setelah login

* \[BARU\] PM adalah role tertinggi di MVP. Tidak ada role admin terpisah.

## **8.2 Daily check-in**

* Setiap member mengisi check-in satu kali per hari kerja

* **\[BARU\]** Window check-in: jam 08.00–12.00 WIB. Di luar window, form tidak tersedia untuk hari yang sama.

* **\[BARU\]** Reset otomatis setiap midnight WIB.

* **\[BARU\]** Weekend (Sabtu–Minggu) tidak termasuk hari kerja. Namun tersedia opsi lembur: member bisa mengisi check-in di weekend dengan mencentang opsi "lembur". Flow form sama dengan check-in hari kerja biasa.

* Form wajib: task yang sedang dikerjakan (pilihan dari assigned tasks \+ free-text)

* Form wajib: ada blocker atau tidak (toggle ya/tidak)

* Jika ada blocker: field notes wajib diisi (minimal 10 karakter)

* Untuk Developer: field tambahan estimasi selesai task (waktu atau persentase) — opsional

* Check-in yang sudah diisi tidak bisa diedit setelah hari yang sama berakhir

* **\[BARU\]** Backfill check-in: member bisa mengisi check-in untuk tanggal lampau (hari kerja) selama masih dalam window 3 bulan terakhir.

* **\[BARU\]** PM dapat melihat semua check-in dalam teks lengkap per member di Dashboard — bukan AI-generated summary.

\#\# Daily Standup apakah bisa nyambungke Dashboard HR? Jika iya mustinya ketika daily standup di isi availablitynya ter convert ke Dashboard HR ini automasi aja si.

Lalu pada Daily Checkin, ada 2 tabs atau 3\.

Yang pertama \[Daily Standup biasa\]  
Form di sini formulanya seperti biasa;   
1\. Categories \[TS,P,O,PS\] berisi categories yang di kerjakan  
2\. \[Nama Task\] input field, Untuk mendiskripsikan task yang di kerjakan  
3.\[Nama Project\] bisa di isi bisa tidak, jika yang di isi O\[mengenai urusan odama\] biasanya ini tidak di isi.   
4\. \[Jam yang di isi\] Mengisi availablity jam kerja.

Tabs yang kedua \[Lembur\]  
Kalau misal pada daily standup itu memiliki waktu riset, berarti nantinya akan ada conflict jika ada seseorang lembur atau melebihi jam kerja, nah karena itu menurutku akan lebih enak jika lembur di assign sendiri aja, jadi kalau tak bayangin di pikiranku \[Jam kerja biasa\] \+ \[Jam lembur\] nah dari ini emang sebaiknya enak dipisah aja si.

Tabs yang ke tiga \[Cuti\]  
Tabs yang ketiga ini berfungsi untuk mengajuankan cuti yang harus meminta approval HR, isinya itu seperti waktu dan alasan. 

Pertanyaan:   
Gimana kalau misal emang lagi available, kondisinya ya? Karena kalau misal ini gak di isi jam nya bisa kalau secara automasi berarti akan di kenali NULL atau gak kerja? Antisipasinya gmn berarti  buat kondisi ini?

## 8.3 Task management

* PM dapat membuat task dengan: judul (wajib), deskripsi/brief, assignee (satu atau lebih), tanggal mulai, deadline, prioritas

* Task memiliki empat status: To-do, In Progress, Done, Blocked

* Member dapat mengubah status task sendiri; tidak bisa mengubah task member lain

* **\[BARU\]** PM dapat mengubah status task semua member.

* **\[BARU\]** Jika satu task di-assign ke beberapa member, semua assignee bisa mengubah status task tersebut.

* **\[BARU\]** Task yang berstatus Done bisa dibuka kembali menjadi In Progress. History perubahan status tersimpan dan bisa dilihat di task detail.

* **\[BARU\]** Task yang berstatus Done disembunyikan secara default dari list. Tersedia toggle 'Tampilkan task selesai' untuk menampilkan kembali.

* Developer dapat menambahkan catatan singkat setiap kali mengubah status

* Task yang berstatus Blocked wajib menyertakan catatan alasan

* PM dapat mengubah semua field task kapan saja, termasuk re-assign

## **8.4 Project management**

* PM dapat membuat project baru dengan nama dan deskripsi singkat

* PM dapat menambah atau menghapus member dari project

* Satu member bisa berada di beberapa project secara bersamaan

* Member hanya dapat melihat project yang mereka termasuk di dalamnya

* PM dapat melihat semua project aktif

* **\[BARU\]** Desainer dan Developer dapat melihat task milik semua member (lintas role) di project yang sama dalam mode read-only.

## **8.5 Visibility & dashboard**

* PM Dashboard menampilkan: jumlah member yang sudah/belum check-in hari ini, task yang berstatus Blocked, task yang overdue (melewati deadline)

* **\[BARU\]** Teks check-in ditampilkan secara lengkap per member — tidak diringkas oleh AI.

* Team overview menampilkan daftar \+-20 member beserta status check-in dan jumlah task aktif hari ini

* Project detail menampilkan semua task di project tersebut, dikelompokkan per status atau per member (PM dapat toggle)

* Member dapat melihat task milik member lain di project yang sama dalam mode read-only

* **\[BARU\]** Member dapat melihat check-in harian milik member lain di project yang sama (read-only).

## 8.6 Permission matrix

**\[BARU\]** Tabel berikut mendefinisikan hak akses per role untuk setiap aksi utama dalam sistem.

| Aksi | PM | Desainer | Developer |
| :---- | :---- | :---- | :---- |
| Buat task | ✓ | – | – |
| Edit task (judul, brief, deadline, prioritas) | ✓ | – | – |
| Assign / re-assign task | ✓ | – | – |
| Ubah status task sendiri | ✓ | ✓ | ✓ |
| Ubah status task member lain | ✓ | – | – |
| Tambah notes saat update status | ✓ | ✓ | ✓ |
| Lihat task milik member lain (project sama) | Can Edit | Read only | Read only |
| Lihat check-in harian milik member lain | Read only | Read only | Read only |
| Lihat PM Dashboard | ✓ | – | – |
| Buat / edit project | ✓ | – | – |
| Tambah / hapus member dari project | ✓ | – | – |
| Lihat semua project aktif | ✓ | – | – |
| Lihat project yang diikuti (read-only) | ✓ | ✓ | ✓ |
| Backfill check-in tanggal lampau | ✓ | ✓ | ✓ |

# **9\. Non-functional requirements**

## **9.1 Performance**

* Halaman Home dan Dashboard harus load dalam kurang dari 2 detik pada koneksi normal (4G)

* Update status task harus real-time atau near real-time (delay \< 5 detik) untuk semua member di project yang sama

* Check-in form harus bisa di-submit dalam satu kali tap/klik tanpa reload halaman

## **9.2 Usability**

* Seluruh workflow harian (check-in \+ update task) dapat diselesaikan dalam kurang dari 2 menit

* **\[BARU\]** Mobile-friendly wajib untuk semua role (PM, Desainer, Developer). Fitur minimum yang harus berfungsi di mobile: check-in harian, lihat todo list, update status task.

* Tidak ada aksi destruktif (hapus task, hapus project) tanpa konfirmasi eksplisit

## **9.3 Reliability**

* Target uptime 99% pada jam kerja (08.00–20.00 WIB)

* Data check-in dan status task tidak boleh hilang karena network error — gunakan optimistic UI dengan retry

## **9.4 Security**

* Member tidak dapat mengakses data di luar project yang mereka ikuti

* PM dashboard tidak bisa diakses oleh Desainer atau Developer

* Password di-hash menggunakan bcrypt atau setara; tidak pernah disimpan dalam plaintext

## **9.5 Data retention**

**\[BARU\]** 

* **\[BARU\]** Data check-in disimpan selama 3 bulan. Setelah itu data diarsipkan atau dihapus.

* **\[BARU\]** Task yang sudah Done tidak dihapus — disembunyikan secara default dengan opsi toggle untuk menampilkan kembali.

# **10\. Prioritas delivery**

## **MVP — Wajib ada di versi pertama**

* Login & autentikasi dengan role

* Home / Today: todo list harian per member

* Daily check-in: form terstruktur \+ summary di PM Dashboard

* Task management: create, assign, update status (PM-01 s/d PM-05, DS-01 s/d DS-04, DV-01 s/d DV-04)

* Project management: create project, assign member

* PM Dashboard: overview check-in (teks lengkap) \+ blocked tasks \+ workload

* Team overview: daftar member \+ status check-in

* Project view (read-only) untuk member

* **\[BARU\]** Permission matrix sesuai section 8.6

* **\[BARU**\] Check-in window 08.00–11.00 WIB \+ reset midnight \+ opsi lembur weekend \+ backfill 3 bulan

* **\[BARU\]** In-app notification (dasar): task blocked, task overdue

* **\[BARU\]** Toggle 'tampilkan task selesai' di list view

## **Fase 2 — Setelah core stabil**

* Notifikasi in-app lanjutan: member belum check-in

* Flag blocked dengan catatan alasan

* My tasks: filter & view lintas project

* Deadline & prioritas per task

* History check-in per member

* **\[BARU\]** Email notification

## **Nice to have — Backlog**

* Attach link Figma / repo / PR ke task

* Export laporan mingguan (CSV) yang bisa dijadikan acuan KPI/OKR member

* Notifikasi dependency task (DV-06)

* SSO domain Odama

# **11\. Open question**

Q: Apakah PM Dashboard menampilkan check-in dalam bentuk teks lengkap, atau ringkasan AI-generated?

Answer \[BARU\]: Teks lengkap per member. Tidak ada AI summary di MVP.

Q: Siapa yang mengelola akun member baru?

Answer: Sementara buat MVP, kita belum ada untuk page user management, jadi kita nambahin manual via database.

Q: Apakah task yang sudah Done bisa dibuka kembali menjadi In Progress?

Answer \[diperbarui\]: Ya, bisa dibuka kembali. History perubahan status tersimpan dan bisa dilihat.

Q: Seberapa panjang retensi data check-in?

Answer \[BARU\]: Data check-in disimpan selama 3 bulan.

Q: Apakah notifikasi email dibutuhkan di MVP?

Answer \[BARU\]: Tidak. MVP fokus pada in-app notification. Email notification akan ditambahkan di Fase 2 setelah internal tool sepenuhnya diadopsi.

Q: Kapan window check-in dan bagaimana weekend ditangani?

Answer \[BARU\]: Check-in tersedia jam 08.00–11.00 WIB, reset midnight. Weekend bukan hari kerja, namun tersedia opsi lembur dengan flow yang sama. Backfill tersedia untuk tanggal lampau dalam 3 bulan terakhir.