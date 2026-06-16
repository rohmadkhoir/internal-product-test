# Revision

# Dashboard

Fitur Dashboard executive dan sales overview (hanya bisa diakses oleh founder): 

Jelaskan secara detail wokrflow fitur executive dan sales overview dengan bahasa yang mudah, semua content itu dapetnya dari fitur yang mana saja (ini kan fungsinya untuk business owner, kenapa tidak dijadikan satu saja?)

# CRM \- Contact dan companies

Fitur crm Contact dan companies (hanya bisa diakses oleh sales, lead pm, hr, dan founder):   
Fitur contact dan companies, kenapa tidak dijadikan satu saja? berikan alsannya, dan kalau semisal harus dipisah, sales harus menginputkan yang company dulu atau yang contact dulu?

pertimbangkan architecture menjadi seperti ini company dan contact dijadikan satu dengan nama fitur contact:

### **1\. Level 1: Navigasi Global & Modul (Berlaku di Semua Tampilan)**

Bagian atas antarmuka yang selalu persisten untuk navigasi tingkat tinggi dan pencarian.

* **Aksi Utama:** Tombol `[ New ]` (Membuat data kontak baru).  
* **Identitas Modul:** Teks "Contacts" beserta ikon pengaturan (Gear).  
* **Alat Pencarian (Search Bar):**  
  * Filter Tag Aktif (Misal: Ikon Bintang, tag "Contacts").  
  * Kolom input teks pencarian.  
  * Dropdown untuk filter lanjutan.

### **2\. Level 2: Tampilan Dashboard (Kanban Board \- Gambar 1\)**

Tampilan awal yang menyajikan ringkasan seluruh data kontak yang dikelompokkan secara visual berdasarkan status atau kategori.

* **Struktur Kolom (Kategorisasi Vertical):**  
  * **None** *(Kondisi tertutup/collapsed di sebelah kiri)* \- Menampilkan jumlah data.  
  * **Customer** \- Menampilkan jumlah data & Tombol `[ + ]` (Tambah Cepat).  
  * **Karyawan** \- Menampilkan jumlah data & Tombol `[ + ]` (Tambah Cepat).  
  * **Referral** \- Menampilkan jumlah data & Tombol `[ + ]` (Tambah Cepat).  
* **Komponen Kartu Kontak (Data Level):**  
  * **Identitas Visual:** Avatar/Inisial dengan latar belakang warna.  
  * **Header Utama:** Nama Entitas/Kontak (ex: Creative Media Group, Agus Setiawan).  
  * **Sub-Header:** Nama Perusahaan/Asal (jika ada).  
  * **Informasi Kontak Cepat:**  
    * Email  
    * Nomor Telepon  
    * Lokasi/Kota  
  * **Label/Tag Status:** Kategori kontak (ex: *Customer, Referral, Karyawan*).  
  * **Metrik & Aksi Bawah (Footer Kartu):** Ikon Edit/Notes, Bintang (Rating/Favorit), Nilai Transaksi ($), Ikon Sinkronisasi, dan Riwayat.

### **3\. Level 3: Tampilan Detail Profil (Record View \- Gambar 2\)**

Halaman spesifik yang terbuka ketika pengguna mengklik salah satu kartu (misalnya kartu "Creative Media Group") pada *Kanban Board*.

* **3.1. Header & Metrik Bisnis (Bagian Atas)**  
  * **Breadcrumb Navigasi:** Menunjukkan hirarki halaman (Contacts \> Creative Media Group).  
  * **Status Indikator:** Ikon *Cloud* (tersimpan) / Silang (batal).  
  * **Smart Buttons (Metrik Terkait):** Berfungsi sebagai informasi ringkas sekaligus tautan ke modul lain.  
    * Opportunities, Sales, Invoiced, Receivable, Subscriptions, Meetings, Tasks, Documents.  
  * **Paginasi:** Navigasi untuk berpindah ke profil kontak berikutnya/sebelumnya `[ < ]` `[ > ]`.  
* **3.2. Informasi Utama Profil (Panel Kiri Atas)**  
  * **Identitas Inti:** Avatar/Logo perusahaan, Nama, Tipe Entitas (Company Employer), Email, Nomor Telepon.  
  * **Informasi Demografis & Legal (Sisi Kiri):**  
    * Alamat Lengkap (Jalan, Kota, Provinsi, Kode Pos, Negara).  
    * NPWP & Status PKP (Checkbox).  
  * **Informasi Kategorisasi (Sisi Kanan):**  
    * Job Position (Posisi Jabatan).  
    * Website.  
    * Tags (Label spesifik seperti "Customer").  
* **3.3. Informasi Tambahan Relasional (Panel Kiri Bawah \- Sistem Tab)** Menyimpan detail lanjutan yang diatur dalam bentuk tab agar tampilan tetap ringkas.  
  * **Menu Tab:** Contacts, Sales & Purchase, Accounting, Partner Assignment, Notes.  
  * **Konten Tab Aktif ("Contacts"):**  
    * Daftar Kartu Sub-Kontak/Individu yang terafiliasi dengan entitas utama (ex: Brandon sebagai CEO, Siti Aminah sebagai Marketing Director).  
    * Tombol `[ Add Related Contacts ]`.  
* **3.4. Aktivitas & Komunikasi (Panel Kanan \- Sidebar)** Ruang kerja untuk riwayat log dan komunikasi langsung.  
  * **Menu Aksi Utama:**  
    * `[ Send message ]` (Kirim pesan eksternal).  
    * `[ Log note ]` (Catatan internal).  
    * `[ Activity ]` (Jadwalkan tindakan).  
  * **Peralatan Tambahan:** Pencarian log, Lampiran dokumen, Daftar pengikut (*Followers*).  
  * **Timeline / Activity Feed:** Riwayat pencatatan kronologis (ex: *Contact created*, perubahan penugasan).

# CRM \- Products

Fitur crm Products (hanya bisa diakses oleh sales, lead pm dan founder):

pertimbangkan architecture ini : 

Alur ini bergerak secara hierarkis: **Katalog Produk ➔ Detail Produk ➔ Detail Template Proyek ➔ Daftar Task (Flow).**

### **Level 1: Global Navigation (Navigasi Persisten)**

Elemen ini selalu ada di bagian paling atas pada setiap layar untuk memandu navigasi utama.

* **Aksi Utama:** Tombol `[ New ]` (Membuat entitas baru sesuai halaman yang sedang dibuka).  
* **Breadcrumbs / Judul:** Menunjukkan jejak navigasi pengguna (Misal: *Products \> Web Development*).  
* **Pencarian (Search Bar):** Kolom input teks dan filter aktif.  
* **View Switcher (Kanan Atas):** Ikon untuk mengubah tampilan (Kanban/Board, List, Calendar, dll).

### **Level 2: Product Catalog Dashboard (Berdasarkan Gambar 1\)**

Tampilan awal berupa *Kanban Board* yang menampilkan daftar produk atau layanan yang ditawarkan.

* **Pengelompokan (Kategori Kolom):**  
  * Content Services  
  * Creative Services  
  * Development  
  * Digital Marketing  
  * Services  
* **Kartu Produk (Product Card):**  
  * Status/Favorit (Ikon Bintang)  
  * Nama Produk/Layanan (Contoh: *Web Development (Landing Page)*)  
  * Harga Dasar (*Price: Rp...*)  
  * Ikon Indikator (Jam untuk *timesheet*, Kalender untuk *booking*).  
* **Tindakan Transisi:** Pengguna mengeklik salah satu kartu produk (misalnya: **Web Development (Landing Page)**) untuk masuk ke Level 3\.

### **Level 3: Product Detail View (Berdasarkan Gambar 2\)**

Halaman profil detail dari produk yang diklik. Menampilkan pengaturan teknis dan akuntansi produk tersebut.

* **Header Utama:**  
  * Nama Produk, Checkbox (*Sales, Purchase, Subscriptions*).  
  * **Smart Buttons:** *Documents, Sold Units*.  
* **Informasi Utama (Sistem Tab):**  
  * Tab Aktif: **General Information**  
    * **Kolom Kiri:** Product Type, Create on Order (*Project & Task*), **Project Template**.  
    * **Kolom Kanan:** Sales Price, Sales Taxes, Cost, Purchase Taxes, Category.  
  * Tab Lainnya: *Sales, Accounting*.  
* **Informasi Tambahan:** Internal Notes, E-Faktur Product Code.  
* **Panel Komunikasi (Kanan):** Chatter/Log riwayat (*Send message, Log note, Activity*).  
* **Tindakan Transisi:** Pengguna mengeklik **Ikon Panah Internal Link** pada kolom *Project Template: Web Development (Landing Page)* untuk masuk ke Level 4\.

### **Level 4: Project Template Profile (Berdasarkan Gambar 3\)**

Halaman detail dari *Template* Proyek yang akan otomatis dibuat ketika produk tersebut terjual.

* **Header Utama:**  
  * Nama Template: *Template: Web Development (Landing Page)*.  
  * Label Pita (Banner): "TEMPLATE".  
  * **Smart Buttons:** **Tasks (0/4)**, Timesheets, Documents, Burndown Chart.  
  * **Status Bar (Pipeline):** *To Do ➔ In Progress ➔ Done ➔ Cancelled*.  
* **Informasi Inti:**  
  * Tags, Project Manager, Planned Date.  
* **Detail Konfigurasi (Sistem Tab):**  
  * Tab *Description*, Tab *Settings*.  
* **Panel Komunikasi (Kanan):** Chatter/Log riwayat.  
* **Tindakan Transisi:** Pengguna mengeklik tombol **Smart Button "Tasks"** di bagian atas untuk mengatur detail *flow* pekerjaan (masuk ke Level 5).

### **Level 5: Task Management / Flow Detail (Berdasarkan Gambar 4\)**

Tampilan *Kanban/List* yang mendetailkan langkah-langkah kerja (*tasks*) di dalam template proyek tersebut.

* **Header Halaman:** Menunjukkan posisi *Tasks* di dalam *Template: Web Development*.  
* **Struktur Kolom (Tahapan/Stages):**  
  * Kolom: **None** (Berisi daftar pekerjaan dasar, bisa disesuaikan dengan tahapan lain seperti *To Do, Review*).  
* **Kartu Task (Flow Pekerjaan):** Berisi rincian langkah kerja yang harus dilakukan tim.  
  4. Mengirimkan list brief form client  
     5. Buat mock up  
     6. Buat Copywriting  
     7. Buat design visual  
* **Komponen Dalam Kartu Task:**  
  * Judul Task.  
  * Estimasi Waktu (Ikon Jam).  
  * Prioritas (Ikon Bintang).  
  * Penugasan/Assignee (Ikon Inisial/Avatar).

**Kesimpulan Alur:** Arsitektur ini dirancang secara relasional (berjenjang). Pengguna tidak perlu membuka menu terpisah untuk mengatur tugas; sistem menghubungkan profil **Produk Jasa** dengan **Sistem Manajemen Proyek (Template)**, dan diakhiri dengan **Rincian Eksekusi (Tasks)**.

# CRM \- Activity

fitur crm activity (hanya bisa diakses oleh sales, lead pm dan founder) : 

- activity dibuat table aja agar bisa di search and request

# Sales \- pipeline

fitur sales pipeline (hanya bisa diakses oleh sales dan founder) : 

* dibagian pipeline, button swith board and list di letakan seposisi dengan button switch dan deals, horizontal auto, yang  kiri  button switch dan deals dan yang kanan button swith board and list (dalam bentuk icon)  
* cara edit dan delete content di fitur pipeline gimana  
- 


# Sales \- Proposal

fitur proposal (hanya bisa diakses oleh sales, lead pm dan founder) : 

- butuh penjelasan mengenai workflow ini ditambah ketika apa, lalu dibagian pipeline juga ada status proposal apakah sinkron dengan itu juga, kalau sinkron gimana workflownya?

# Sales \- Sales analytics

fitur sales analytics (hanya bisa diakses oleh sales, lead pm dan founder) : 

pertimbangkan architecture ini : 

### **1\. Panel Key Performance Indicator (KPI) / Scorecards (Bagian Atas)**

Area ini memberikan ringkasan metrik performa bisnis utama dalam satu periode tertentu. Setiap kartu menampilkan angka aktual dan persentase perbandingan dengan periode sebelumnya.

* **Quotations (Penawaran):** Menampilkan total dokumen penawaran harga yang dibuat (Angka: 0\) beserta indikator tren (0.0% *since last period*).  
* **Orders (Pesanan Penjualan):** Menampilkan total pesanan yang telah dikonfirmasi (Angka: 4\) beserta indikator tren kenaikan.  
* **Revenue (Pendapatan):** Menampilkan total nilai pendapatan yang dihasilkan (Nilai: Rp31,000k) beserta indikator tren kenaikan.  
* **Average Order (Rata-rata Nilai Pesanan):** Menampilkan rata-rata nilai pendapatan per pesanan (Nilai: Rp7,750k) beserta indikator tren kenaikan.

### **2\. Area Visualisasi Data Utama (Bagian Tengah)**

Area ini menyajikan representasi visual dari tren pendapatan seiring berjalannya waktu agar pengguna dapat melihat pola secara grafis.

* **Judul Grafik:** "Monthly Sales" (Penjualan Bulanan).  
* **Jenis Grafik:** Grafik Titik/Garis (*Point/Line Chart*).  
* **Sumbu Y (Vertikal):** "Revenue" (Skala pendapatan dari 0 hingga 35,000k).  
* **Sumbu X (Horizontal):** Garis waktu periode bulan (Tercatat: "May 2026").  
* **Titik Data:** Plot nilai pendapatan pada waktu spesifik (sebuah titik pada koordinat May 2026 dan garis batas \~31,000k).

### **3\. Area Tabel Rincian Data (Bagian Bawah)**

Area ini menampilkan rincian data tabular untuk transaksi-transaksi teratas, dibagi menjadi dua panel berdampingan.

* **Panel Kiri: Top Quotations (Penawaran Teratas)**  
  * Menampilkan penawaran harga dengan nilai tertinggi (dalam gambar ini kondisinya kosong/belum ada data).  
  * **Header Kolom:** *Customer* (Pelanggan), *Salesperson* (Tenaga Penjual), *Revenue* (Pendapatan \- dengan fitur urut/sortir).  
* **Panel Kanan: Top Sales Orders (Pesanan Penjualan Teratas)**  
  * Menampilkan transaksi pesanan yang sudah terkonfirmasi dengan nilai tertinggi.  
  * **Header Kolom:** *Customer* (Pelanggan), *Salesperson* (Tenaga Penjual), *Revenue* (Pendapatan \- dengan fitur urut/sortir).  
  * **Baris Data (Records):** Daftar 4 transaksi dari pelanggan "Creative Media Group" yang ditangani oleh *salesperson* (Grik Candra...) beserta nilai Rupiah spesifik dari masing-masing transaksi (mulai dari Rp10,000,000.00 hingga Rp3,500,000.00).

# Sales and billings

fitur sales and billing : quotes, order, invoice, payments (hanya bisa diakses oleh sales dan founder) : 

- jelaskan mengenai workflow ini, gimana cara pakainya dan ini akan sinkron dengan fitur yang mana saja

pertimbangkan architecture untuk quotes : 

halam awal quotes  

Tampilan ini menggunakan format **List View (Tabel Data)** untuk merangkum seluruh dokumen transaksi.

### **1\. Navigasi Global & Kontrol Tampilan (Baris Atas)**

Area ini berfungsi untuk pencarian, pengaturan tata letak halaman, dan pembuatan data baru.

* **Aksi Utama & Identitas Modul:**  
  * Tombol `[ New ]` (Membuat dokumen Quotation baru).  
  * Judul Halaman "Quotations" beserta ikon pengaturan/Gear.  
* **Alat Pencarian (Search Bar):**  
  * Filter Tag Aktif: "My Quotations" (menandakan data yang tampil hanya milik pengguna yang sedang login).  
  * Kolom input teks pencarian ("*Search...*").  
  * Dropdown untuk opsi filter/pengelompokan lanjutan.  
* **Kontrol Navigasi & Tampilan (Kanan Atas):**  
  * **Paginasi:** Indikator jumlah data (1-4/4) beserta tombol panah `[ < ]` `[ > ]` untuk berpindah halaman.  
  * **View Switcher (Pengalih Tampilan):** Deretan ikon untuk mengubah format visual data. Mode **List (Tabel)** sedang aktif. Opsi lainnya meliputi Kanban, Map, Calendar, Pivot/Graph, dan Activity.

### **2\. Area Data Utama (Tabel List View)**

Ini adalah inti halaman yang menampilkan daftar dokumen penawaran harga secara berbaris (*rows*).

* **Header Kolom (Kategori Data):** Mengatur informasi apa saja yang ditampilkan untuk setiap dokumen.  
  * **Checkbox:** Untuk memilih baris secara massal (Select All).  
  * **Number:** Nomor identitas dokumen/referensi (Contoh: S00004).  
  * **Creation Date:** Waktu pembuatan dokumen (Contoh: May 26, 2:34 PM).  
  * **Customer:** Nama klien atau pelanggan (Contoh: Creative Media Group).  
  * **Salesperson:** Staf/pengguna yang bertanggung jawab atas penawaran tersebut beserta avatar inisialnya.  
  * **Activities:** Ikon jam penanda jadwal aktivitas/tugas terkait dokumen tersebut.  
  * **Total:** Nilai akhir transaksi dalam Rupiah (Rp).  
  * **Status:** Label tahapan/kondisi dokumen saat ini (Contoh: *Sales Order* berwarna hijau).  
  * **Toggles/Options (Pojok Kanan):** Ikon pengaturan untuk menambah atau menyembunyikan kolom pada tabel.  
* **Baris Data (Records):** Menampilkan rincian dari masing-masing Quotation secara horizontal sesuai dengan kolom yang ada (terdapat 4 baris data yang terlihat pada gambar).

### **3\. Footer Tabel (Kalkulasi Otomatis)**

Area di bagian paling bawah tabel yang berfungsi memberikan ringkasan angka agregat.

* **Total Akumulasi:** Menampilkan jumlah total keseluruhan dari seluruh penawaran harga yang ada di daftar tersebut pada bagian bawah kolom **Total** (Contoh: Rp 34,410,000...).

halam detail quotes ketika diklik : 

detail quotes ketika diklik print atau create invoice akan ngeprint atau mencetak invoice, dan jika di klik send akan mengirimkan ke email client yang dituju, dan ketika klik create payment akan disambungkan ke stripe (jika perlu backend, di notes saja untuk agent backend) : 

Tampilan ini merupakan kelanjutan dari dokumen *Quotation* yang telah dikonfirmasi dan masuk ke tahap pengerjaan/penagihan.

### **1\. Navigasi Global & Smart Buttons (Bagian Atas)**

Area ini memuat navigasi halaman dan metrik relasional yang terhubung dengan pesanan ini.

* **Breadcrumbs & Navigasi:**  
  * Tombol `[ New ]` (Membuat pesanan baru).  
  * Teks "Quotations / S00004" (Menunjukkan jejak navigasi kembali ke daftar penawaran).  
* **Smart Buttons (Tautan Modul Terkait):** Menampilkan dokumen turunan yang tercipta otomatis dari pesanan ini.  
  * **Projects:** Menampilkan jumlah proyek/tugas terkait (Contoh: *1 Projects, 5 Tasks*).  
  * **Recorded Hours:** Menunjukkan waktu yang telah dicatat (Contoh: *Recorded 0 Hours*).  
  * **Invoices:** Menunjukkan jumlah faktur/tagihan yang telah dibuat (Contoh: *Invoices 1*).  
* **Kontrol Halaman:** Paginasi data (1/4) dan tombol `[ < ]` `[ > ]`.

### **2\. Bar Aksi & Status Dokumen (Header)**

Area ini mengontrol tindakan eksekusi lanjutan dan melacak status pesanan.

* **Aksi Utama (Kiri):**  
  * Tombol `[ Create Invoice ]` (Disorot/Primary \- Untuk membuat faktur penagihan).  
  * Tombol `[ Send ]` (Kirim ulang via email).  
  * Tombol `[ Preview ]` (Pratinjau tampilan pelanggan).  
  * Tombol `[ Cancel ]` (Membatalkan pesanan).  
* **Status Bar / Pipeline (Kanan):**  
  * Tahapan: *Quotation ➔ Quotation Sent ➔ **Sales Order*** (Status aktif saat ini menandakan penawaran telah disetujui).

### **3\. Informasi Utama Dokumen (Panel Kiri)**

Area kerja utama yang menampilkan rincian kesepakatan transaksi.

* **3.1. Identitas Pesanan (Bagian Atas)**  
  * **Nomor Referensi:** S00004 (Ukuran teks besar).  
  * **Kolom Kiri:** *Customer* (Creative Media Group beserta alamat lengkap).  
  * **Kolom Kanan:** *Order Date* (Tanggal pesanan dikonfirmasi), *Payment Terms* (15 Days), *Promised Delivery*.  
* **3.2. Rincian Item Pesanan (Sistem Tab)**  
  * **Menu Tab:** *Order Lines, Other Info, Notes*.  
  * **Konten Tab Aktif ("Order Lines"):**  
    * **Tabel Data Produk:** Terdapat penambahan kolom metrik dibandingkan tahap Quotation, yaitu **Delivered** (Jumlah terkirim) dan **Invoiced** (Jumlah tertagih).  
    * **Baris 1 (Produk Utama):** *Web Development (Landing Page)* \- Qty: 1, Delivered: 0, Invoiced: 0, Price: Rp 10.000.000.  
    * **Baris 2 (Grup/Seksi):** *Down Payments* (Uang Muka).  
    * **Baris 3 (Item Tagihan):** *Down Payment (ref: INV/2026/00005...)* \- Invoiced: 1, Price: Rp 3.000.000.  
    * **Aksi Baris:** `Add a product`, `Add a section`, `Add a note`, `Catalog`.  
* **3.3. Ringkasan & Kalkulasi (Bagian Bawah)**  
  * Syarat dan Ketentuan (*Terms and conditions...*).  
  * Tombol `[ Discount ]`.  
  * Total Biaya: *Untaxed Amount* (Rp 10.000.000), *Non-luxury Good Taxes* (Rp 1.100.000), **Total** (Rp 11.100.000).

### **4\. Panel Komunikasi & Riwayat (Sidebar Kanan)**

Area ini berfungsi sebagai log audit dan riwayat interaksi, yang kini menampilkan jejak konversi transaksi.

* **Menu Aksi:**  
  1. `[ Send message ]`, `[ Log note ]`, `[ Activity ]`.  
* **Timeline / Activity Feed (Riwayat Status Kronologis):** Menampilkan perjalanan dokumen dari bawah ke atas:  
  1. *Sales Order created* (Awal mula rekaman).  
  2. Pengiriman email penawaran secara otomatis (dilengkapi lampiran PDF *Quotation \- S00004* dan template isi email).  
  3. Perubahan status dokumen (*Quotation confirmed: Quotation Sent ➔ Sales Order*).  
  4. Pembuatan tagihan uang muka (*Down payment invoice has been created*).  
  5. Status pembayaran uang muka (*Invoice INV/2026/00005 paid*).

# Workspace \- daily checkin dan today

fitur workspace today, daily checkin jadikan satu saja (bisa diakses oleh semuanya) : 

- ketika mengisi Daily Standup, Lembur, Cuti data ini akan otomatis tampil dimana agar personalnya dapat mengedit dan menghapusnya juga, selama daily standup   
- fitur hr mana yang bisa merekap daily standup, agar hr bisa melihat track record mereka selama bekerja untuk di evaluasi monthly, quartar ataupun tahunan  
- fitur hr mana yang digunakan untuk acc lemburan  
- fitur hr mana yang bisa acc cuti

untuk bagian information architecture pada daily checkin kamu bisa mempertimbangkan ini untuk penambahan detailnya:

### **Level 1: Tampilan Awal / Kehadiran (Berdasarkan Gambar 1\)**

Tampilan ini berfungsi sebagai *dashboard* mini untuk status kehadiran pengguna sebelum memulai pencatatan waktu kerja spesifik.

* **Header / Sapaan:**  
  * Teks sapaan "Welcome back"  
  * Nama Pengguna (Contoh: *Grik Candra Gunawan (grcgu)\!*)  
* **Daftar Riwayat Sesi (Hari Ini):**  
  * Log waktu mulai dan selesai (Contoh: *01:44 PM \- 01:44 PM*)  
  * Durasi per sesi (Contoh: *0h00, 0h01*)  
* **Ringkasan Waktu:**  
  * Label "Today" (Hari ini)  
  * Total durasi jam kerja hari ini (Contoh: *0h02*)  
* **Aksi Utama (Transisi ke Gambar 2):**  
  * Tombol `[ Check in ]` \-\> **Tindakan:** Mengklik tombol ini akan mengaktifkan sesi kerja dan membawa pengguna ke tampilan Detail Pencatatan Waktu (Gambar 2).

### **Level 2: Detail Pencatatan Waktu / Timesheets (Berdasarkan Gambar 2\)**

Setelah pengguna melakukan *Check in*, panel berubah menjadi alat pencatat waktu aktif (*stopwatch/tracker*) untuk tugas atau proyek tertentu.

* **Header:**  
  * Judul "Timesheets"  
* **Formulir Pencatatan Aktif (Entri Saat Ini):**  
  * **Deskripsi Aktivitas:** Kolom input teks ("*Describe your activity...*")  
  * **Pemilihan Proyek/Tugas (Transisi ke Gambar 3):** *Dropdown field* yang menampilkan proyek/produk saat ini (Contoh: *S00002 \- Social Media Management...*) beserta deskripsinya. \-\> **Tindakan:** Mengklik *field* ini akan membuka *modal popup* pencarian proyek (Gambar 3).  
  * **Indikator Waktu (Timer):** Angka durasi berjalan (*0h 0m 35s*)  
  * **Status Tagihan:** *Toggle switch* "Billable" (Aktif/Tidak Aktif)  
  * **Aksi Form:** Tombol `[ Create ]` (Simpan entri) dan tombol `[ Reset ]` (Ulangi waktu)  
* **Daftar Riwayat Timesheet Sebelumnya:**  
  * Menampilkan log aktivitas masa lalu dengan rincian: Judul aktivitas ("/"), Nama Proyek (*S00001 \- Template...*), dan Durasi (*15m, 2h 30m*).  
* **Footer / Ringkasan Global:**  
  * Tombol Aksi: `[ Check out ]` (Untuk mengakhiri seluruh sesi jam kerja harian).  
  * Metrik Total: *Total 16h 00m* (Jam kerja keseluruhan) dan informasi tambahan (contoh: *over 8h 00m*).

### **Level 3: Modal Pemilihan Proyek (Berdasarkan Gambar 3\)**

Tampilan *pop-up* (modal) ini muncul ketika pengguna ingin mengganti atau mencari proyek/tugas spesifik untuk dicatat waktunya pada Level 2\.

* **Header Modal:**  
  * Judul "Search: Project"  
* **Pencarian & Filter (Search Bar):**  
  * Filter aktif (Contoh: Tag "My Favorites")  
  * Kolom pencarian teks ("*Search...*")  
  * Ikon *Dropdown* untuk opsi filter lanjutan  
* **Tabel Data Proyek:**  
  * **Header Kolom:** *Name* (Nama), *Customer* (Pelanggan), *Project Manager* (Manajer Proyek), *Stage* (Tahapan). Terdapat ikon sortir di sebelah kanan.  
  * **Area Konten Utama:** Menampilkan daftar proyek (Dalam gambar ini, kondisinya adalah *Empty State* atau "No record found. Adjust your filters or create a new record.").  
* **Footer Modal:**  
  * Tombol `[ Create New ]` (Membuat data proyek baru langsung dari tampilan ini).  
  * Tombol `[ Close ]` (Menutup modal dan kembali ke Level 2).

# Workspace \- projects and my task

fitur workspace today, daily checkin jadikan satu saja (bisa diakses oleh semuanya, tapi isinya berdasarkan task yang dia kerjakan atau dia dapatkan) : 

pertimbangkan architecture berikut 

Tampilan ini memvisualisasikan alur kerja proyek dari awal hingga akhir menggunakan sistem kolom berskala.

### **1\. Navigasi Global & Kontrol Tampilan (Bagian Atas)**

Area persisten untuk navigasi tingkat tinggi, pencarian, dan pengaturan tampilan data.

* **Aksi Utama:** Tombol `[ New ]` (Membuat entitas proyek baru).  
* **Identitas Modul:** Teks "Projects" beserta ikon pengaturan (*Gear*).  
* **Pencarian (Search Bar):** Kolom input pencarian teks.  
* **Pengalih Tampilan (View Switcher \- Kanan Atas):** Deretan ikon untuk mengubah format antarmuka. Mode yang sedang aktif adalah **Kanban/Board** (ikon paling kiri), dengan opsi lain seperti *List*, *Map*, *Calendar*, dll.

### **2\. Struktur Papan Kanban (Kolom Status)**

Pengelompokan vertikal yang menunjukkan tahapan (*stages*) atau status proyek saat ini.

* **Elemen Header Kolom:**  
  * Judul Tahapan: **To Do**, **In Progress**, **Done**, **Cancelled**.  
  * Indikator Jumlah Data (Angka di sudut kanan atas header kolom, ex: 1, 4, 2, 2).  
  * Tombol `[ + ]` untuk menambah proyek secara cepat pada tahap tersebut.  
  * *Progress Bar* / Garis Warna (terletak di bawah judul kolom, menunjukkan komposisi status di dalam tahap tersebut).

### **3\. Komponen Kartu Proyek (Card Level)**

Kartu yang mewakili setiap individu proyek, dirancang untuk menampilkan metrik dan informasi utama secara ringkas.

* **Identitas & Informasi Utama:**  
  * Ikon Bintang (Tandai sebagai favorit/prioritas).  
  * Judul/Nomor Referensi Proyek (Contoh: *S00004 \- Template: Web Development...* atau *Booking Fees*).  
  * Identitas Klien/Pelanggan (Ikon profil \+ Nama klien, ex: *Creative Media Group*).  
  * Rentang Tanggal (Terlihat pada beberapa kartu, ex: *May 25 ➔ Jun 5*).  
* **Metrik & Aksi (Bagian Bawah Kartu):**  
  * **Jumlah Tugas (Tasks):** Menampilkan total tugas di dalam proyek tersebut (ex: *5 Tasks*, *0 Tasks*).  
  * **Estimasi/Pencatatan Waktu:** Kotak berisi angka jam (ex: *1h*, *28h*, *0h 45m*).  
  * **Ikon Jam:** Tautan pintas menuju modul *Timesheet* atau rekaman aktivitas.  
  * **Penugasan (Assignee):** Avatar inisial penanggung jawab proyek (ex: huruf 'G' berlatar warna).  
  * **Indikator Warna (Kanan Bawah):** Titik warna yang merepresentasikan status spesifik proyek (Abu-abu, Hijau, Biru, Kuning, Merah, Ungu).

### **4\. Elemen Interaktif (Tooltip/Hover State)**

Informasi tambahan (pop-up mini) yang muncul ketika kursor diarahkan ke elemen tertentu (dalam hal ini, diarahkan ke avatar *Assignee* di kolom "To Do").

* **Kartu Profil Mini (Hover Card):**  
  * **Avatar Besar:** Inisial dengan indikator status *online* (titik hijau).  
  * **Nama Pengguna:** Grik Candra Gunawan (grcgu).  
  * **Kontak:** Alamat email (ikon amplop).  
  * **Aksi Langsung:** Tombol teks `[ Send message ]` (Kirim pesan) dan `[ View Profile ]` (Lihat detail profil).

ketika diklik detail project : 

Tampilan ini menyajikan seluruh informasi manajerial dan konfigurasi teknis dari sebuah proyek yang sedang berjalan.

### **1\. Navigasi Global & Smart Buttons (Baris Atas)**

Area ini berfungsi untuk navigasi tingkat tinggi dan memantau metrik utama yang terhubung dengan proyek ini.

* **Breadcrumbs & Aksi Dasar:**  
  * Tombol `[ New ]` (Membuat proyek baru).  
  * Jejak Navigasi: *Projects \> S00004 \- Template: Web Development (Landing P...*  
  * Status Dokumen: Ikon *Cloud* (Simpan) dan *Cross* (Batal).  
* **Smart Buttons (Metrik & Pintasan):** Deretan tombol yang menampilkan rangkuman data dan menghubungkan pengguna ke modul terkait.  
  * Sales (Penjualan) \+ Nilai Rupiah  
  * Real Costs (Biaya Riil)  
  * Tasks (Tugas yang selesai/total: 0/5)  
  * Status (Set Status)  
  * Timesheets (Waktu tercatat/alokasi: 0 / 50 Hours)  
  * Invoices (Faktur)  
  * Documents (Dokumen)  
  * Dropdown "More"  
* **Status Bar / Pipeline (Kanan Atas):** Menunjukkan tahapan proyek saat ini (Tahap **To Do** sedang aktif dengan estimasi waktu 6m, dilanjutkan dengan *In Progress*, *Done*, *Cancelled*).  
* **Kontrol Halaman (Pojok Kanan Atas):** Paginasi (1/9) untuk berpindah ke proyek lain.

### **2\. Informasi Utama Proyek (Panel Kiri Atas)**

Area ini menampilkan identitas inti dari proyek yang sedang dibuka.

* **Header Utama:**  
  * Judul Proyek: "S00004 \- Template: Web Development (Landing Page)"  
  * Ikon Bintang (Favorit).  
* **Kolom Kiri (Informasi Pelanggan):**  
  * Nama Perusahaan (Creative Media Group)  
  * Alamat Lengkap (Jl. Braga No. 45, Bandung)  
  * Nomor Telepon  
  * Email  
  * Tags (Label proyek).  
* **Kolom Kanan (Manajemen Proyek):**  
  * Project Manager (Penanggung Jawab: Bagus Pratama).  
  * Planned Date (Rentang waktu perencanaan: May 26 ➔ Jun 26).

### **3\. Konfigurasi & Rincian Lanjutan (Panel Kiri Bawah \- Sistem Tab)**

Bagian ini menggunakan navigasi tab untuk mengatur rincian teknis, deskripsi, dan pengaturan proyek tanpa memenuhi layar.

* **Menu Tab Tersedia:** *Map, Description, Settings, Invoicing.*  
* **Konten Tab Aktif ("Settings"):**  
  * **Kolom Kiri:**  
    * Name of Tasks (Nama sebutan tugas).  
    * Project's Email (Alias email khusus proyek).  
    * Visibility (Hak akses proyek: *All internal users and invited portal users* sedang aktif).  
    * Documents Folder (Nama folder penyimpanan dokumen).  
  * **Kolom Kanan:**  
    * Allocated Time (Alokasi waktu: 50h).  
    * Sales Order (Nomor referensi pesanan penjualan).  
    * Sales Order Item (Rincian item pesanan).  
  * **Bagian Tambahan (Tasks Management):**  
    * Checkbox untuk *Recurring Tasks* (Tugas berulang).

### **4\. Aktivitas & Komunikasi (Panel Kanan \- Sidebar)**

Area *chatter* untuk komunikasi internal tim dan jejak rekam (log) sistem.

* **Menu Aksi Utama:**  
  * `[ Send message ]` (Kirim pesan).  
  * `[ Log note ]` (Catatan internal).  
  * `[ Activity ]` (Jadwalkan aktivitas).  
* **Alat Tambahan:** Pencarian, Lampiran (*Paperclip*), Pengikut/Followers (2 pengguna).  
* **Timeline / Activity Feed:** Log kronologis yang mencatat pembentukan awal proyek ini.  
  * Log: *Project created* (Proyek dibuat).  
  * Log: *Project created from template Template: Web Development (Landing Page)* oleh pengguna Grik Candra Gunawan.

# Workspace \- Approvals

fitur approvals (untuk fitur perlu approval hanya bisa diakses oleh hr dan founder) (untuk fitur pengajuan bisa diakses oleh semua member bisa tambah hapus delete) :

- buat dalam bentuk table agar mudah untuk crud, dan bisa search and filter juga  

# Manage \- PM Dashboard

Fitur PM Dashboard (hanya bisa diakses oleh hr, lead pm dan founder) : 

- jelaskan workflownya

# Manage \- Capacity & Team

Fitur Capacity (hanya bisa diakses oleh hr, lead pm dan founder) : 

- jelaskan workflownya

# Manage \- Performance, onboarding & recruitment

fitur Manage \- Performance, onboarding & recruitment (hanya bisa diakses oleh founder dan hr) : 

- jelaskan workflownya  
- belum ada crud di onboarding  
- belum ada crud di perfromance

# Manage \- freelancer

fitur Manage \- Performance, onboarding & recruitment (hanya bisa diakses oleh lead pm, founder dan hr) : 

- belum ada crud  
- jelaskan workflow fitur ini

# Knowledge \- sop

- fitur knowledge ini bisa diakses oleh semuanya  
- hanya founder dan hr yang bisa crud yang lain hanya can view saja

# Client portal

jelaskan workflownya dan bagaimana crud nya

# Settings

settings hanya bisa diakses oleh founder untuk manage role, username, email, password yang sekarang belum ada

selain itu mereka hanya bisa mengganti gambar profilenya mereka saja 

# Tambahan fitur Finance

Finance (hanya bisa diakses finance dan founder) : 

**Real Margins** dengan format tampilan Tabel Pivot (*Pivot View*) berdasarkan gambar yang Anda unggah.

### **1\. Navigasi Global & Pencarian (Baris Atas)**

Area ini berfungsi untuk identifikasi halaman dan penyaringan rentang data yang ditampilkan pada tabel.

* **Identitas Halaman:**  
  * Judul Halaman: "Real Margins" beserta ikon *Gear* (Pengaturan).  
* **Alat Pencarian & Filter (Search Bar):**  
  * Filter Waktu Aktif: Tag "Date: For the Last 365 Days" (Menampilkan data 1 tahun terakhir).  
  * Kolom input pencarian teks ("*Search...*").  
  * Dropdown untuk filter dan pengelompokan lanjutan.

### **2\. Bar Aksi Tabel Pivot (Toolbar)**

Area kontrol khusus untuk memanipulasi bagaimana data di dalam tabel pivot disajikan dan diekspor.

* **Menu Parameter Metrik:** Tombol dropdown `[ Measures ]` (Untuk memilih jenis nilai metrik yang akan dihitung, saat ini menampilkan "Amount").  
* **Integrasi & Ekspor:**  
  * Tombol `[ Insert in Spreadsheet ]` (Memasukkan data tabel ke modul spreadsheet internal).  
* **Kontrol Tata Letak & Tampilan:**  
  * Ikon panah bolak-balik: `[ Flip axis ]` (Memutar posisi baris menjadi kolom dan sebaliknya \- *sedang disorot kursor*).  
  * Ikon `[ + ]`: Expand (Untuk membuka seluruh rincian/cabang data yang terlipat).  
  * Ikon *Download*: Unduh data (Mengekspor tabel ke format file seperti Excel/CSV).

### **3\. Area Data Utama (Struktur Tabel Pivot)**

Ini adalah inti dari halaman, menampilkan tabulasi silang (matriks) dari data keuangan yang dikelompokkan secara hierarkis.

* **3.1. Sumbu X (Kolom Horizontal): Entitas Proyek / Referensi** Kolom-kolom ini mengelompokkan data berdasarkan referensi transaksi atau proyek spesifik. Setiap kolom utama memiliki sub-kolom "Amount".  
  * `+ 500001 - Creative Media Group`  
  * `+ 500002 - Creative Media Group`  
  * `+ 500003 - Creative Media Group`  
  * `+ 500004 - Creative Media Group`  
  * `+ Web Development (Landing Page)`  
  * **Kolom Akhir:** Total akumulasi (Amount) secara horizontal untuk semua proyek.  
* **3.2. Sumbu Y (Baris Vertikal): Hierarki Kategori Keuangan** Baris ini mengklasifikasikan aliran dana (uang masuk dan keluar) dengan struktur pohon (bisa dilipat/dibuka).  
  * **Total** (Induk/Root)  
    * **Costs** (Total Biaya/Pengeluaran)  
      * `+ Timesheets (Fixed Price)`  
      * `+ Timesheets (Non-Billable)`  
      * `+ Other Costs`  
    * **Revenues** (Total Pendapatan)  
      * `+ Revenues (Fixed Price)`  
      * `+ Other Revenues`  
* **3.3. Sel Data (Nilai Metrik)**  
  * Perpotongan antara Sumbu X (Proyek) dan Sumbu Y (Kategori Keuangan) yang berisi nilai mata uang (Rupiah/Rp).  
  * Contoh: Pendapatan (*Other Revenues*) untuk proyek 500001 adalah Rp 8,000,000.00, sedangkan pengeluaran (*Other Costs*) untuk proyek 500002 tercatat sebagai \-Rp 3,500,000.00.

lalu buatkan untuk finance bisa crud, untuk bulanan, lihat pada doccument finance.json