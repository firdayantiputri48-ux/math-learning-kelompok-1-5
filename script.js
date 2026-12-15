
// ==========================================
// MATH LEARNING - UNIVERSITAS NIAS (UNIAS)
// MATERI KELOMPOK 1–5
// ==========================================

function q(soal, pilihan, benar, bahas) {
    return { soal, pilihan, benar, bahas };
}

const daftarMateri = [

    // ======================================
    // MATERI 1: BARISAN DAN DERET
    // ======================================
    {
        judul: "Barisan dan Deret",
        deskripsi: "Mempelajari pola bilangan, barisan aritmetika, geometri, dan penerapannya.",

        submateri: [
            {
                judul: "1. Tujuan Pembelajaran",
                isi: `
                    <p>Setelah mempelajari materi ini, mahasiswa diharapkan mampu:</p>
                    <ul>
                        <li>Menjelaskan pengertian barisan dan deret.</li>
                        <li>Membedakan barisan aritmetika dan geometri.</li>
                        <li>Menentukan suku ke-n suatu barisan.</li>
                        <li>Menghitung jumlah beberapa suku dalam deret.</li>
                        <li>Menerapkan konsep barisan dan deret dalam kehidupan sehari-hari.</li>
                    </ul>
                `
            },
            {
                judul: "2. Pengertian Barisan dan Deret",
                isi: `
                    <h3>A. Barisan Bilangan</h3>
                    <p>Barisan bilangan adalah susunan bilangan yang memiliki pola atau aturan tertentu. Setiap bilangan dalam barisan disebut suku.</p>
                    <p>Contoh:</p>
                    <p>2, 4, 6, 8, 10, ...</p>
                    <p>Barisan tersebut memiliki pola penambahan 2.</p>

                    <h3>B. Deret Bilangan</h3>
                    <p>Deret adalah penjumlahan suku-suku dari suatu barisan.</p>
                    <p>Contoh:</p>
                    <p>2 + 4 + 6 + 8 + 10 = 30</p>

                    <h3>C. Perbedaan Barisan dan Deret</h3>
                    <p>Barisan merupakan susunan bilangan, sedangkan deret merupakan hasil penjumlahan suku-suku dalam barisan.</p>
                `
            },
            {
                judul: "3. Barisan Aritmetika",
                isi: `
                    <p>Barisan aritmetika adalah barisan bilangan yang memiliki selisih tetap antara dua suku berurutan. Selisih tetap tersebut disebut beda dan dilambangkan dengan <b>b</b>.</p>

                    <h3>Rumus suku ke-n</h3>
                    <div class="rumus-math">\\[U_n = a + (n-1)b\\]</div>

                    <p>Keterangan:</p>
                    <ul>
                        <li><b>Uₙ</b> = suku ke-n</li>
                        <li><b>a</b> = suku pertama</li>
                        <li><b>n</b> = nomor suku</li>
                        <li><b>b</b> = beda</li>
                    </ul>

                    <h3>Contoh soal</h3>
                    <p>Diketahui barisan 3, 7, 11, 15, ... Tentukan suku ke-10.</p>

                    <p>Penyelesaian:</p>
                    <p>Suku pertama a = 3 dan beda b = 7 − 3 = 4.</p>
                    <div class="rumus-math">\\[U_{10}=3+(10-1)4\\]</div>
                    <div class="rumus-math">\\[U_{10}=3+36=39\\]</div>
                    <p><b>Jadi, suku ke-10 adalah 39.</b></p>
                `
            },
            {
                judul: "4. Deret Aritmetika",
                isi: `
                    <p>Deret aritmetika adalah penjumlahan suku-suku dari barisan aritmetika.</p>

                    <h3>Rumus jumlah n suku pertama</h3>
                    <div class="rumus-math">\\[S_n=\\frac{n}{2}(a+U_n)\\]</div>
                    <p>Rumus lainnya:</p>
                    <div class="rumus-math">\\[S_n=\\frac{n}{2}[2a+(n-1)b]\\]</div>

                    <h3>Contoh soal</h3>
                    <p>Tentukan jumlah 10 suku pertama dari deret 2 + 4 + 6 + 8 + ...</p>

                    <p>Diketahui a = 2, b = 2, dan n = 10.</p>
                    <div class="rumus-math">\\[S_{10}=\\frac{10}{2}[2(2)+(10-1)2]\\]</div>
                    <div class="rumus-math">\\[S_{10}=5(4+18)\\]</div>
                    <div class="rumus-math">\\[S_{10}=110\\]</div>
                    <p><b>Jadi, jumlah 10 suku pertama adalah 110.</b></p>
                `
            },
            {
                judul: "5. Barisan Geometri",
                isi: `
                    <p>Barisan geometri adalah barisan bilangan yang memiliki perbandingan atau rasio tetap antara dua suku berurutan.</p>

                    <h3>Rumus suku ke-n</h3>
                    <div class="rumus-math">\\[U_n=a\\cdot r^{n-1}\\]</div>

                    <p>Keterangan:</p>
                    <ul>
                        <li><b>a</b> = suku pertama</li>
                        <li><b>r</b> = rasio</li>
                        <li><b>n</b> = nomor suku</li>
                        <li><b>Uₙ</b> = suku ke-n</li>
                    </ul>

                    <h3>Contoh soal</h3>
                    <p>Diketahui barisan 2, 6, 18, 54, ... Tentukan suku ke-5.</p>
                    <p>Diketahui a = 2 dan r = 3.</p>
                    <div class="rumus-math">\\[U_5=2\\cdot 3^{5-1}\\]</div>
                    <div class="rumus-math">\\[U_5=2\\cdot81=162\\]</div>
                    <p><b>Jadi, suku ke-5 adalah 162.</b></p>
                `
            },
            {
                judul: "6. Deret Geometri",
                isi: `
                    <p>Deret geometri merupakan penjumlahan suku-suku dari barisan geometri.</p>

                    <h3>Rumus jumlah n suku pertama</h3>
                    <p>Untuk r ≠ 1:</p>
                    <div class="rumus-math">\\[S_n=\\frac{a(r^n-1)}{r-1}\\]</div>
                    <p>Rumus tersebut dapat digunakan untuk rasio positif maupun negatif selama r tidak sama dengan 1.</p>

                    <h3>Contoh soal</h3>
                    <p>Hitung jumlah 4 suku pertama dari deret 2 + 4 + 8 + 16.</p>
                    <p>Diketahui a = 2, r = 2, dan n = 4.</p>
                    <div class="rumus-math">\\[S_4=\\frac{2(2^4-1)}{2-1}\\]</div>
                    <div class="rumus-math">\\[S_4=2(15)=30\\]</div>
                    <p><b>Jadi, jumlahnya adalah 30.</b></p>
                `
            },
            {
                judul: "7. Deret Geometri Tak Hingga",
                isi: `
                    <p>Deret geometri tak hingga adalah deret geometri yang memiliki jumlah suku tidak terbatas.</p>
                    <p>Deret ini memiliki jumlah tertentu apabila nilai mutlak rasionya kurang dari 1.</p>

                    <h3>Rumus jumlah tak hingga</h3>
                    <div class="rumus-math">\\[S_\\infty=\\frac{a}{1-r}\\]</div>
                    <p>Syarat: \\(|r| &lt; 1\\).</p>

                    <h3>Contoh soal</h3>
                    <p>Tentukan jumlah deret 8 + 4 + 2 + 1 + ...</p>
                    <p>Diketahui a = 8 dan r = ½.</p>
                    <div class="rumus-math">\\[S_\\infty=\\frac{8}{1-\\frac{1}{2}}\\]</div>
                    <div class="rumus-math">\\[S_\\infty=\\frac{8}{\\frac{1}{2}}=16\\]</div>
                    <p><b>Jadi, jumlah deret tak hingga adalah 16.</b></p>
                `
            },
            {
                judul: "8. Barisan Fibonacci",
                isi: `
                    <p>Barisan Fibonacci adalah barisan bilangan yang setiap sukunya, mulai dari suku ketiga, merupakan hasil penjumlahan dua suku sebelumnya.</p>

                    <p>Contoh:</p>
                    <p>1, 1, 2, 3, 5, 8, 13, 21, ...</p>

                    <h3>Aturan Fibonacci</h3>
                    <div class="rumus-math">\\[F_n=F_{n-1}+F_{n-2}\\]</div>
                    <p>Dengan nilai awal F₁ = 1 dan F₂ = 1.</p>

                    <h3>Contoh</h3>
                    <p>Jika dua suku sebelumnya adalah 8 dan 13, maka suku berikutnya adalah:</p>
                    <div class="rumus-math">\\[8+13=21\\]</div>
                    <p>Barisan Fibonacci ditemukan dalam berbagai pembahasan matematika dan pola pertumbuhan.</p>
                `
            },
            {
                judul: "9. Penerapan Barisan dan Deret",
                isi: `
                    <p>Barisan dan deret digunakan dalam berbagai bidang kehidupan, antara lain:</p>

                    <h3>A. Bidang Ekonomi</h3>
                    <p>Digunakan untuk menghitung tabungan berkala, bunga, dan perkembangan nilai investasi melalui model matematika yang sesuai.</p>

                    <h3>B. Bidang Teknologi Informasi</h3>
                    <p>Digunakan untuk menganalisis pola pertumbuhan data, pengulangan proses, dan efisiensi algoritma.</p>

                    <h3>C. Bidang Pendidikan</h3>
                    <p>Digunakan untuk mengenali pola bilangan dan membantu menyelesaikan permasalahan matematika.</p>

                    <h3>D. Kehidupan Sehari-hari</h3>
                    <p>Contohnya menghitung susunan kursi bertingkat, pola tabungan, dan pertumbuhan jumlah benda berdasarkan aturan tertentu.</p>
                `
            },
            {
                judul: "10. Rangkuman Barisan dan Deret",
                isi: `
                    <ul>
                        <li>Barisan adalah susunan bilangan yang mengikuti pola tertentu.</li>
                        <li>Deret adalah penjumlahan suku-suku suatu barisan.</li>
                        <li>Barisan aritmetika memiliki beda tetap.</li>
                        <li>Deret aritmetika merupakan penjumlahan suku barisan aritmetika.</li>
                        <li>Barisan geometri memiliki rasio tetap.</li>
                        <li>Deret geometri merupakan penjumlahan suku barisan geometri.</li>
                        <li>Deret geometri tak hingga memiliki jumlah jika nilai mutlak rasionya kurang dari 1.</li>
                        <li>Fibonacci memiliki aturan penjumlahan dua suku sebelumnya.</li>
                    </ul>
                    <p>Dengan memahami konsep dan rumus tersebut, mahasiswa dapat menyelesaikan berbagai permasalahan yang berkaitan dengan pola bilangan.</p>
                `
            }
        ],

        kuis: [
            q("Apa yang dimaksud dengan barisan aritmetika?", [
                "Barisan dengan beda tetap",
                "Barisan dengan rasio tetap",
                "Barisan tanpa pola",
                "Barisan bilangan acak"
            ], 0, "Barisan aritmetika memiliki selisih atau beda yang tetap antara dua suku berurutan."),

            q("Diketahui barisan 5, 8, 11, 14, ... Berapakah suku ke-6?", [
                "17",
                "18",
                "20",
                "23"
            ], 2, "a = 5 dan b = 3. U₆ = 5 + (6 − 1) × 3 = 20."),

            q("Apa rumus suku ke-n barisan geometri?", [
                "Uₙ = a + (n − 1)b",
                "Uₙ = a × rⁿ⁻¹",
                "Sₙ = n × a",
                "Uₙ = a − r"
            ], 1, "Rumus suku ke-n barisan geometri adalah Uₙ = a × rⁿ⁻¹."),

            q("Diketahui deret 2 + 4 + 6 + 8. Berapakah jumlahnya?", [
                "16",
                "18",
                "20",
                "22"
            ], 2, "Jumlah deret adalah 2 + 4 + 6 + 8 = 20."),

            q("Apa syarat deret geometri tak hingga mempunyai jumlah?", [
                "r lebih besar dari 1",
                "r sama dengan 1",
                "Nilai mutlak r kurang dari 1",
                "r selalu sama dengan 2"
            ], 2, "Deret geometri tak hingga mempunyai jumlah jika nilai mutlak rasionya kurang dari 1.")
        ]
    },

    // ======================================
    // MATERI 2: TRIGONOMETRI DAN KOORDINAT
    // ======================================
    {
        judul: "Trigonometri dan Sistem Koordinat",
        deskripsi: "Mempelajari hubungan sudut, sisi segitiga, dan sistem koordinat.",

        submateri: [
            {
                judul: "1. Tujuan Pembelajaran",
                isi: `
                    <ul>
                        <li>Memahami pengertian trigonometri.</li>
                        <li>Mengenal sinus, cosinus, dan tangen.</li>
                        <li>Memahami sudut dan satuannya.</li>
                        <li>Memahami sistem koordinat Kartesius.</li>
                        <li>Menerapkan trigonometri dalam teknologi dan kehidupan sehari-hari.</li>
                    </ul>
                `
            },
            {
                judul: "2. Pengertian Trigonometri",
                isi: `
                    <p>Trigonometri adalah cabang matematika yang mempelajari hubungan antara sudut dan panjang sisi segitiga.</p>
                    <p>Trigonometri banyak digunakan dalam pengukuran, teknik, navigasi, fisika, dan komputer grafis.</p>
                `
            },
            {
                judul: "3. Perbandingan Trigonometri",
                isi: `
                    <p>Pada segitiga siku-siku terdapat tiga perbandingan dasar:</p>
                    <div class="rumus-math">\\[\\sin\\theta=\\frac{\\text{sisi depan}}{\\text{sisi miring}}\\]</div>
                    <div class="rumus-math">\\[\\cos\\theta=\\frac{\\text{sisi samping}}{\\text{sisi miring}}\\]</div>
                    <div class="rumus-math">\\[\\tan\\theta=\\frac{\\text{sisi depan}}{\\text{sisi samping}}\\]</div>
                    <p>Ketiga perbandingan tersebut dikenal dengan istilah SOH, CAH, dan TOA.</p>
                `
            },
            {
                judul: "4. Sudut dan Satuan Sudut",
                isi: `
                    <p>Sudut adalah daerah yang dibentuk oleh dua garis atau sinar garis yang bertemu pada satu titik.</p>
                    <p>Satuan sudut yang umum digunakan adalah derajat dan radian.</p>
                    <div class="rumus-math">\\[180^\\circ=\\pi\\text{ radian}\\]</div>
                    <div class="rumus-math">\\[360^\\circ=2\\pi\\text{ radian}\\]</div>
                `
            },
            {
                judul: "5. Identitas Trigonometri",
                isi: `
                    <p>Identitas trigonometri adalah persamaan yang benar untuk setiap sudut pada daerah yang memenuhi syaratnya.</p>
                    <div class="rumus-math">\\[\\sin^2\\theta+\\cos^2\\theta=1\\]</div>

// Lanjutan MATERI 2: TRIGONOMETRI DAN SISTEM KOORDINAT

                    <h3>Contoh penggunaan identitas</h3>
                    <p>Jika sin θ = 3/5 dan θ merupakan sudut lancip, maka:</p>
                    <div class="rumus-math">\\[\\cos^2\\theta=1-\\sin^2\\theta\\]</div>
                    <div class="rumus-math">\\[\\cos^2\\theta=1-\\frac{9}{25}=\\frac{16}{25}\\]</div>
                    <p>Karena sudut lancip, nilai cosinus positif, sehingga cos θ = 4/5.</p>
                `
            },
            {
                judul: "6. Sistem Koordinat Kartesius",
                isi: `
                    <p>Sistem koordinat Kartesius adalah sistem untuk menentukan letak suatu titik pada bidang menggunakan dua garis bilangan yang saling tegak lurus.</p>
                    <ul>
                        <li>Sumbu X adalah garis mendatar atau horizontal.</li>
                        <li>Sumbu Y adalah garis tegak atau vertikal.</li>
                        <li>Titik asal adalah perpotongan kedua sumbu, yaitu (0, 0).</li>
                    </ul>
                    <p>Setiap titik ditulis dalam bentuk (x, y). Nilai x menunjukkan posisi mendatar dan nilai y menunjukkan posisi tegak.</p>

                    <h3>Contoh</h3>
                    <p>Titik A(3, 2) berarti bergerak 3 satuan ke kanan dan 2 satuan ke atas dari titik asal.</p>
                `
            },
            {
                judul: "7. Kuadran pada Koordinat",
                isi: `
                    <p>Bidang koordinat Kartesius dibagi menjadi empat kuadran.</p>
                    <ul>
                        <li>Kuadran I: x positif dan y positif.</li>
                        <li>Kuadran II: x negatif dan y positif.</li>
                        <li>Kuadran III: x negatif dan y negatif.</li>
                        <li>Kuadran IV: x positif dan y negatif.</li>
                    </ul>
                    <p>Kuadran membantu menentukan tanda koordinat serta tanda nilai perbandingan trigonometri pada sudut tertentu.</p>
                `
            },
            {
                judul: "8. Jarak Dua Titik",
                isi: `
                    <p>Jarak antara dua titik pada bidang koordinat dapat dihitung menggunakan Teorema Pythagoras.</p>
                    <div class="rumus-math">\\[d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\\]</div>

                    <h3>Contoh soal</h3>
                    <p>Tentukan jarak titik A(1, 2) dan B(4, 6).</p>
                    <div class="rumus-math">\\[d=\\sqrt{(4-1)^2+(6-2)^2}\\]</div>
                    <div class="rumus-math">\\[d=\\sqrt{9+16}=\\sqrt{25}=5\\]</div>
                    <p>Jadi, jarak kedua titik adalah 5 satuan.</p>
                `
            },
            {
                judul: "9. Penerapan Trigonometri dan Koordinat",
                isi: `
                    <h3>A. Pengukuran tinggi</h3>
                    <p>Trigonometri dapat digunakan untuk memperkirakan tinggi gedung atau pohon dengan mengukur jarak pengamat dan sudut elevasi.</p>

                    <h3>B. Navigasi</h3>
                    <p>Konsep sudut dan koordinat membantu menentukan arah serta posisi dalam sistem navigasi.</p>

                    <h3>C. Teknologi komputer</h3>
                    <p>Koordinat digunakan untuk menentukan posisi objek pada layar komputer. Trigonometri juga digunakan dalam rotasi dan transformasi objek pada grafika komputer.</p>

                    <h3>D. Teknik dan konstruksi</h3>
                    <p>Trigonometri membantu menghitung kemiringan, panjang sisi, dan sudut pada perencanaan bangunan.</p>
                `
            },
            {
                judul: "10. Rangkuman Trigonometri dan Koordinat",
                isi: `
                    <ul>
                        <li>Trigonometri mempelajari hubungan sudut dan sisi segitiga.</li>
                        <li>Sinus, cosinus, dan tangen merupakan perbandingan trigonometri dasar.</li>
                        <li>Sudut dapat dinyatakan dalam derajat maupun radian.</li>
                        <li>Identitas dasar trigonometri adalah sin² θ + cos² θ = 1.</li>
                        <li>Sistem koordinat Kartesius menggunakan sumbu X dan Y.</li>
                        <li>Jarak dua titik dapat dihitung menggunakan Teorema Pythagoras.</li>
                    </ul>
                `
            }
        ],

        kuis: [
            q("Apa yang dipelajari dalam trigonometri?", [
                "Hubungan sudut dan sisi segitiga",
                "Operasi matriks saja",
                "Peluang kejadian",
                "Statistik penduduk"
            ], 0, "Trigonometri mempelajari hubungan antara sudut dan panjang sisi segitiga."),

            q("Sinus suatu sudut pada segitiga siku-siku adalah perbandingan antara ...", [
                "Sisi samping dan sisi miring",
                "Sisi depan dan sisi miring",
                "Sisi depan dan sisi samping",
                "Sisi miring dan sisi depan"
            ], 1, "Sinus adalah perbandingan sisi depan terhadap sisi miring."),

            q("Berapakah nilai 180 derajat dalam radian?", [
                "π radian",
                "2π radian",
                "π/2 radian",
                "π/4 radian"
            ], 0, "180 derajat sama dengan π radian."),

            q("Titik (3, 2) berada pada kuadran ...", [
                "I",
                "II",
                "III",
                "IV"
            ], 0, "Koordinat (3, 2) memiliki x positif dan y positif sehingga berada di kuadran I."),

            q("Jarak antara titik (0, 0) dan (3, 4) adalah ...", [
                "3 satuan",
                "4 satuan",
                "5 satuan",
                "7 satuan"
            ], 2, "Jarak = √(3² + 4²) = √25 = 5 satuan.")
        ]
    },

    // ======================================
    // MATERI 3: MATRIKS
    // ======================================
    {
        judul: "Matriks",
        deskripsi: "Mempelajari susunan bilangan dalam baris dan kolom serta operasi-operasinya.",

        submateri: [
            {
                judul: "1. Tujuan Pembelajaran",
                isi: `
                    <p>Setelah mempelajari materi matriks, mahasiswa diharapkan mampu:</p>
                    <ul>
                        <li>Menjelaskan pengertian dan bentuk matriks.</li>
                        <li>Menentukan ordo dan elemen matriks.</li>
                        <li>Mengenali jenis-jenis matriks.</li>
                        <li>Melakukan operasi penjumlahan dan pengurangan matriks.</li>
                        <li>Melakukan perkalian matriks dan menghitung determinan matriks sederhana.</li>
                        <li>Menjelaskan penerapan matriks dalam teknologi informasi.</li>
                    </ul>
                `
            },
            {
                judul: "2. Pengertian Matriks",
                isi: `
                    <p>Matriks adalah susunan bilangan atau elemen yang disusun dalam baris dan kolom serta ditulis di antara tanda kurung.</p>
                    <p>Contoh matriks:</p>
                    <div class="rumus-math">\\[A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\]</div>
                    <p>Matriks tersebut memiliki dua baris dan dua kolom.</p>
                    <p>Elemen matriks merupakan bilangan yang berada pada posisi tertentu dalam matriks.</p>
                `
            },
            {
                judul: "3. Ordo Matriks",
                isi: `
                    <p>Ordo matriks menyatakan banyaknya baris dan kolom. Penulisannya adalah m × n, dengan m menunjukkan jumlah baris dan n menunjukkan jumlah kolom.</p>

                    <h3>Contoh</h3>
                    <div class="rumus-math">\\[B=\\begin{bmatrix}2&4&6\\\\1&3&5\\end{bmatrix}\\]</div>
                    <p>Matriks B memiliki 2 baris dan 3 kolom, sehingga ordonya adalah 2 × 3.</p>
                `
            },
            {
                judul: "4. Jenis-Jenis Matriks",
                isi: `
                    <h3>A. Matriks baris</h3>
                    <p>Matriks yang hanya memiliki satu baris.</p>
                    <div class="rumus-math">\\[\\begin{bmatrix}1&2&3\\end{bmatrix}\\]</div>

                    <h3>B. Matriks kolom</h3>
                    <p>Matriks yang hanya memiliki satu kolom.</p>
                    <div class="rumus-math">\\[\\begin{bmatrix}1\\\\2\\\\3\\end{bmatrix}\\]</div>

                    <h3>C. Matriks persegi</h3>
                    <p>Matriks yang memiliki jumlah baris sama dengan jumlah kolom.</p>

                    <h3>D. Matriks nol</h3>
                    <p>Matriks yang seluruh elemennya bernilai nol.</p>

                    <h3>E. Matriks identitas</h3>
                    <p>Matriks persegi yang elemen diagonal utamanya bernilai satu dan elemen lainnya nol.</p>
                    <div class="rumus-math">\\[I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}\\]</div>

                    <h3>F. Matriks diagonal</h3>
                    <p>Matriks persegi yang semua elemen di luar diagonal utamanya bernilai nol.</p>
                `
            },
            {
                judul: "5. Kesamaan Matriks",
                isi: `
                    <p>Dua matriks dikatakan sama apabila memiliki ordo yang sama dan setiap elemen yang seletak memiliki nilai yang sama.</p>

                    <h3>Contoh</h3>
                    <div class="rumus-math">\\[A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix},\\quad B=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix}\\]</div>
                    <p>Matriks A dan B sama karena ordonya sama dan seluruh elemen yang seletak bernilai sama.</p>
                `
            },
            {
                judul: "6. Penjumlahan dan Pengurangan Matriks",
                isi: `
                    <p>Dua matriks dapat dijumlahkan atau dikurangkan jika memiliki ordo yang sama. Operasi dilakukan pada elemen-elemen yang seletak.</p>

                    <h3>Contoh penjumlahan</h3>
                    <div class="rumus-math">\\[A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix},\\quad B=\\begin{bmatrix}5&6\\\\7&8\\end{bmatrix}\\]</div>
                    <div class="rumus-math">\\[A+B=\\begin{bmatrix}1+5&2+6\\\\3+7&4+8\\end{bmatrix}\\]</div>
                    <div class="rumus-math">\\[A+B=\\begin{bmatrix}6&8\\\\10&12\\end{bmatrix}\\]</div>

                    <h3>Contoh pengurangan</h3>
                    <div class="rumus-math">\\[A-B=\\begin{bmatrix}-4&-4\\\\-4&-4\\end{bmatrix}\\]</div>
                `
            },
            {
                judul: "7. Perkalian Matriks",
                isi: `
                    <p>Perkalian dua matriks dapat dilakukan jika jumlah kolom matriks pertama sama dengan jumlah baris matriks kedua.</p>
                    <p>Jika matriks A berordo m × n dan matriks B berordo n × p, maka hasil perkalian AB berordo m × p.</p>

                    <h3>Contoh</h3>
                    <div class="rumus-math">\\[A=\\begin{bmatrix}1&2\\\\3&4\\end{bmatrix},\\quad B=\\begin{bmatrix}2&0\\\\1&2\\end{bmatrix}\\]</div>
                    <div class="rumus-math">\\[AB=\\begin{bmatrix}(1)(2)+(2)(1)&(1)(0)+(2)(2)\\\\(3)(2)+(4)(1)&(3)(0)+(4)(2)\\end{bmatrix}\\]</div>
                    <div class="rumus-math">\\[AB=\\begin{bmatrix}4&4\\\\10&8\\end{bmatrix}\\]</div>
                `
            },
            {
                judul: "8. Determinan Matriks Ordo 2 × 2",
                isi: `
                    <p>Determinan adalah nilai skalar yang dapat dihitung dari matriks persegi. Untuk matriks berordo 2 × 2, determinan dihitung dengan mengalikan elemen diagonal utama lalu dikurangi hasil kali elemen diagonal lainnya.</p>

                    <div class="rumus-math">\\[A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\]</div>
                    <div class="rumus-math">\\[\\det(A)=ad-bc\\]</div>

                    <h3>Contoh</h3>
                    <div class="rumus-math">\\[A=\\begin{bmatrix}2&3\\\\1&4\\end{bmatrix}\\]</div>
                    <div class="rumus-math">\\[\\det(A)=(2)(4)-(3)(1)=5\\]</div>
                    <p>Jadi, determinan matriks A adalah 5.</p>
                `
            },
            {
                judul: "9. Penerapan Matriks dalam Teknologi Informasi",
                isi: `
                    <h3>A. Grafika komputer</h3>
                    <p>Matriks digunakan untuk melakukan transformasi objek, seperti translasi, rotasi, dan penskalaan dalam bidang grafika komputer.</p>

                    <h3>B. Pengolahan citra digital</h3>
                    <p>Gambar digital dapat direpresentasikan sebagai susunan nilai piksel. Susunan tersebut dapat diolah menggunakan operasi matriks.</p>

                    <h3>C. Kecerdasan buatan</h3>
                    <p>Matriks digunakan untuk menyimpan dan mengolah data dalam berbagai metode pembelajaran mesin dan jaringan saraf.</p>

                    <h3>D. Analisis data</h3>
                    <p>Matriks membantu menyusun data dalam bentuk baris dan kolom sehingga lebih mudah dianalisis menggunakan operasi matematika.</p>
                `
            },
            {
                judul: "10. Rangkuman Matriks",
                isi: `
                    <ul>
                        <li>Matriks adalah susunan elemen dalam baris dan kolom.</li>
                        <li>Ordo menunjukkan jumlah baris dan kolom.</li>
                        <li>Jenis matriks antara lain matriks baris, kolom, persegi, nol, identitas, dan diagonal.</li>
                        <li>Penjumlahan dan pengurangan dilakukan pada elemen yang seletak.</li>
                        <li>Perkalian matriks memiliki syarat kesesuaian jumlah kolom dan baris.</li>
                        <li>Determinan dapat dihitung pada matriks persegi.</li>
                        <li>Matriks digunakan dalam grafika komputer, pengolahan citra, dan analisis data.</li>
                    </ul>
                `
            }
        ],

        kuis: [
            q("Apa yang dimaksud dengan matriks?", [
                "Susunan bilangan dalam baris dan kolom",
                "Kumpulan bilangan tanpa susunan",
                "Operasi penjumlahan saja",
                "Garis pada bidang koordinat"
            ], 0, "Matriks merupakan susunan elemen yang ditata dalam baris dan kolom."),

            q("Matriks dengan 3 baris dan 2 kolom memiliki ordo ...", [
                "2 × 3",
                "3 × 2",
                "3 × 3",
                "2 × 2"
            ], 1, "Ordo ditulis sebagai jumlah baris × jumlah kolom, yaitu 3 × 2."),

            q("Matriks identitas memiliki elemen diagonal utama berupa ...", [
                "Angka nol semua",
                "Angka satu",
                "Angka dua",
                "Bilangan negatif"
            ], 1, "Elemen diagonal utama matriks identitas bernilai satu, sedangkan elemen lainnya nol."),

            q("Syarat penjumlahan dua matriks adalah ...", [
                "Memiliki ordo yang sama",
                "Memiliki determinan sama",
                "Memiliki elemen berbeda",
                "Jumlah kolom harus selalu satu"
            ], 0, "Penjumlahan matriks dilakukan jika kedua matriks memiliki ordo yang sama."),

            q("Determinan matriks [ [2, 3], [1, 4] ] adalah ...", [
                "3",
                "5",
                "8",
                "11"
            ], 1, "Determinan = (2 × 4) − (3 × 1) = 8 − 3 = 5.")
        ]
    },

// ======================================
// MATERI 4: LOGIKA MATEMATIKA
// ======================================
{
    judul: "Logika Matematika",
    deskripsi: "Mempelajari pernyataan, nilai kebenaran, operator logika, dan penarikan kesimpulan.",

    submateri: [
        {
            judul: "1. Tujuan Pembelajaran",
            isi: `
                <p>Setelah mempelajari materi ini, mahasiswa diharapkan mampu:</p>
                <ul>
                    <li>Menjelaskan pengertian logika matematika.</li>
                    <li>Membedakan pernyataan dan bukan pernyataan.</li>
                    <li>Menentukan nilai kebenaran suatu pernyataan.</li>
                    <li>Memahami operator logika.</li>
                    <li>Menyusun tabel kebenaran.</li>
                    <li>Memahami implikasi dan ekuivalensi.</li>
                    <li>Menerapkan logika dalam pemrograman komputer.</li>
                </ul>
            `
        },
        {
            judul: "2. Pengertian Logika Matematika",
            isi: `
                <p>Logika matematika adalah cabang matematika yang mempelajari aturan berpikir secara sistematis untuk menentukan apakah suatu pernyataan benar atau salah.</p>
                <p>Logika digunakan dalam pembuktian matematika, pengambilan keputusan, penyusunan algoritma, dan pemrograman komputer.</p>
                <h3>Contoh</h3>
                <p>"2 adalah bilangan genap" merupakan pernyataan yang bernilai benar.</p>
                <p>"5 lebih kecil dari 3" merupakan pernyataan yang bernilai salah.</p>
            `
        },
        {
            judul: "3. Pernyataan dan Nilai Kebenaran",
            isi: `
                <p>Pernyataan adalah kalimat deklaratif yang dapat ditentukan nilai kebenarannya, yaitu benar atau salah.</p>
                <p>Nilai benar biasanya dilambangkan dengan B atau T, sedangkan nilai salah dilambangkan dengan S atau F.</p>
                <h3>Contoh pernyataan</h3>
                <ul>
                    <li>Jakarta adalah ibu kota Indonesia. (Benar)</li>
                    <li>10 adalah bilangan ganjil. (Salah)</li>
                </ul>
                <h3>Bukan pernyataan</h3>
                <p>Kalimat perintah, pertanyaan, atau kalimat yang belum memiliki nilai kebenaran tertentu bukan merupakan pernyataan logika.</p>
                <p>Contoh: "Tolong tutup pintu!" dan "Siapa nama kamu?"</p>
            `
        },
        {
            judul: "4. Negasi atau Ingkaran",
            isi: `
                <p>Negasi adalah operasi logika yang membalik nilai kebenaran suatu pernyataan. Negasi dari pernyataan p ditulis ¬p.</p>
                <div class="rumus-math">\\[\\neg p\\]</div>
                <h3>Tabel kebenaran negasi</h3>
                <table>
                    <tr><th>p</th><th>¬p</th></tr>
                    <tr><td>Benar</td><td>Salah</td></tr>
                    <tr><td>Salah</td><td>Benar</td></tr>
                </table>
                <h3>Contoh</h3>
                <p>p: "Hari ini hujan."</p>
                <p>¬p: "Hari ini tidak hujan."</p>
            `
        },
        {
            judul: "5. Konjungsi (DAN)",
            isi: `
                <p>Konjungsi adalah gabungan dua pernyataan menggunakan kata "dan". Simbolnya adalah ∧.</p>
                <div class="rumus-math">\\[p\\land q\\]</div>
                <p>Konjungsi bernilai benar apabila kedua pernyataan bernilai benar.</p>
                <h3>Tabel kebenaran</h3>
                <table>
                    <tr><th>p</th><th>q</th><th>p ∧ q</th></tr>
                    <tr><td>B</td><td>B</td><td>B</td></tr>
                    <tr><td>B</td><td>S</td><td>S</td></tr>
                    <tr><td>S</td><td>B</td><td>S</td></tr>
                    <tr><td>S</td><td>S</td><td>S</td></tr>
                </table>
                <p>Contoh: "2 adalah bilangan genap dan 3 adalah bilangan ganjil." Pernyataan gabungan tersebut bernilai benar.</p>
            `
        },
        {
            judul: "6. Disjungsi (ATAU)",
            isi: `
                <p>Disjungsi adalah gabungan dua pernyataan menggunakan kata "atau". Simbolnya adalah ∨.</p>
                <div class="rumus-math">\\[p\\lor q\\]</div>
                <p>Dalam disjungsi inklusif, pernyataan bernilai salah hanya apabila kedua pernyataan bernilai salah.</p>
                <h3>Tabel kebenaran</h3>
                <table>
                    <tr><th>p</th><th>q</th><th>p ∨ q</th></tr>
                    <tr><td>B</td><td>B</td><td>B</td></tr>
                    <tr><td>B</td><td>S</td><td>B</td></tr>
                    <tr><td>S</td><td>B</td><td>B</td></tr>
                    <tr><td>S</td><td>S</td><td>S</td></tr>
                </table>
            `
        },
        {
            judul: "7. Implikasi",
            isi: `
                <p>Implikasi adalah hubungan dua pernyataan yang dinyatakan dengan kalimat "jika p, maka q". Simbolnya adalah →.</p>
                <div class="rumus-math">\\[p\\rightarrow q\\]</div>
                <h3>Tabel kebenaran</h3>
                <table>
                    <tr><th>p</th><th>q</th><th>p → q</th></tr>
                    <tr><td>B</td><td>B</td><td>B</td></tr>
                    <tr><td>B</td><td>S</td><td>S</td></tr>
                    <tr><td>S</td><td>B</td><td>B</td></tr>
                    <tr><td>S</td><td>S</td><td>B</td></tr>
                </table>
                <p>Implikasi hanya bernilai salah ketika p benar dan q salah.</p>
                <h3>Contoh</h3>
                <p>Jika suatu bilangan habis dibagi 4, maka bilangan tersebut genap. Pernyataan ini merupakan contoh implikasi yang benar untuk bilangan bulat.</p>
            `
        },
        {
            judul: "8. Biimplikasi",
            isi: `
                <p>Biimplikasi adalah hubungan dua pernyataan yang menyatakan "p jika dan hanya jika q". Simbolnya adalah ↔.</p>
                <div class="rumus-math">\\[p\\leftrightarrow q\\]</div>
                <p>Biimplikasi bernilai benar apabila kedua pernyataan memiliki nilai kebenaran yang sama.</p>
                <table>
                    <tr><th>p</th><th>q</th><th>p ↔ q</th></tr>
                    <tr><td>B</td><td>B</td><td>B</td></tr>
                    <tr><td>B</td><td>S</td><td>S</td></tr>
                    <tr><td>S</td><td>B</td><td>S</td></tr>
                    <tr><td>S</td><td>S</td><td>B</td></tr>
                </table>
            `
        },
        {
            judul: "9. Penerapan Logika dalam Teknologi Informasi",
            isi: `
                <h3>A. Pemrograman komputer</h3>
                <p>Operator logika digunakan dalam percabangan program seperti AND, OR, dan NOT.</p>
                <h3>B. Sistem keamanan</h3>
                <p>Logika digunakan untuk menentukan apakah pengguna memenuhi persyaratan akses berdasarkan kombinasi kondisi tertentu.</p>
                <h3>C. Basis data</h3>
                <p>Operator AND dan OR digunakan untuk menggabungkan kondisi dalam pencarian data.</p>
                <h3>D. Algoritma</h3>
                <p>Logika membantu menyusun langkah-langkah penyelesaian masalah dan menentukan keputusan dalam algoritma.</p>
                <h3>Contoh sederhana</h3>
                <pre><code>if (nilai >= 60 && kehadiran >= 75) {
    console.log("Lulus");
} else {
    console.log("Belum lulus");
}</code></pre>
                <p>Program tersebut menggunakan operator AND (&&). Kedua kondisi harus benar agar hasilnya "Lulus".</p>
            `
        },
        {
            judul: "10. Rangkuman Logika Matematika",
            isi: `
                <ul>
                    <li>Logika matematika mempelajari penalaran dan nilai kebenaran.</li>
                    <li>Pernyataan memiliki nilai benar atau salah.</li>
                    <li>Negasi membalik nilai kebenaran.</li>
                    <li>Konjungsi menggunakan operator DAN.</li>
                    <li>Disjungsi menggunakan operator ATAU.</li>
                    <li>Implikasi menyatakan hubungan jika-maka.</li>
                    <li>Biimplikasi menyatakan hubungan jika dan hanya jika.</li>
                    <li>Logika digunakan dalam algoritma, pemrograman, dan basis data.</li>
                </ul>
            `
        }
    ],

    kuis: [
        q("Apa yang dipelajari dalam logika matematika?", [
            "Penalaran dan nilai kebenaran",
            "Pengukuran panjang saja",
            "Pengolahan gambar saja",
            "Perhitungan luas bangun saja"
        ], 0, "Logika matematika mempelajari aturan penalaran dan nilai kebenaran suatu pernyataan."),

        q("Negasi dari pernyataan 'Hari ini hujan' adalah ...", [
            "Hari ini sangat dingin",
            "Hari ini tidak hujan",
            "Besok akan hujan",
            "Hari ini berawan"
        ], 1, "Negasi membalik atau menyangkal pernyataan semula."),

        q("Simbol konjungsi dalam logika matematika adalah ...", [
            "∨",
            "→",
            "∧",
            "↔"
        ], 2, "Konjungsi atau DAN dilambangkan dengan ∧."),

        q("Konjungsi p dan q bernilai benar apabila ...", [
            "Keduanya benar",
            "Keduanya salah",
            "p benar dan q salah",
            "p salah dan q benar"
        ], 0, "Konjungsi hanya benar jika kedua pernyataannya benar."),

        q("Operator AND dalam pemrograman berkaitan dengan operasi logika ...", [
            "Disjungsi",
            "Konjungsi",
            "Negasi",
            "Biimplikasi"
        ], 1, "AND merupakan operator konjungsi yang mengharuskan kedua kondisi bernilai benar.")
    ]
},

// ======================================
// MATERI 5: MATEMATIKA DALAM TEKNOLOGI INFORMASI
// ======================================
{
    judul: "Penerapan Matematika dalam Teknologi Informasi",
    deskripsi: "Mempelajari peran matematika dalam komputer, pemrograman, data, dan teknologi digital.",

    submateri: [
        {
            judul: "1. Tujuan Pembelajaran",
            isi: `
                <p>Setelah mempelajari materi ini, mahasiswa diharapkan mampu:</p>
                <ul>
                    <li>Menjelaskan hubungan matematika dan teknologi informasi.</li>
                    <li>Memahami sistem bilangan komputer.</li>
                    <li>Mengenal penggunaan logika dalam pemrograman.</li>
                    <li>Memahami peran aljabar dan matriks dalam pengolahan data.</li>
                    <li>Mengenal konsep dasar algoritma.</li>
                    <li>Memberikan contoh penerapan matematika dalam teknologi digital.</li>
                </ul>
            `
        },
        {
            judul: "2. Hubungan Matematika dan Teknologi Informasi",
            isi: `
                <p>Matematika merupakan dasar penting dalam perkembangan teknologi informasi. Banyak proses komputasi menggunakan konsep bilangan, logika, aljabar, statistika, dan matematika diskrit.</p>
                <p>Matematika membantu komputer melakukan perhitungan, mengolah data, menyimpan informasi, serta menjalankan instruksi secara sistematis.</p>
                <h3>Contoh penerapan</h3>
                <ul>
                    <li>Perhitungan dalam aplikasi keuangan.</li>
                    <li>Pengolahan data dalam basis data.</li>
                    <li>Pengembangan algoritma pencarian.</li>
                    <li>Pengolahan gambar dan suara digital.</li>
                </ul>
            `
        },
        {
            judul: "3. Sistem Bilangan Komputer",
            isi: `
                <p>Sistem bilangan adalah cara untuk menuliskan dan menyatakan suatu nilai menggunakan simbol atau angka tertentu.</p>
                <h3>A. Desimal</h3>
                <p>Sistem bilangan desimal menggunakan sepuluh simbol, yaitu 0 sampai 9.</p>
                <h3>B. Biner</h3>
                <p>Sistem bilangan biner menggunakan dua simbol, yaitu 0 dan 1. Sistem ini menjadi dasar representasi data digital dalam komputer.</p>
                <h3>C. Oktal</h3>
                <p>Sistem bilangan oktal menggunakan delapan simbol, yaitu 0 sampai 7.</p>
                <h3>D. Heksadesimal</h3>
                <p>Sistem bilangan heksadesimal menggunakan enam belas simbol, yaitu 0 sampai 9 dan A sampai F.</p>
            `
        },
        {
            judul: "4. Konversi Bilangan Desimal ke Biner",
            isi: `
                <p>Konversi desimal ke biner dapat dilakukan dengan membagi bilangan desimal secara berulang dengan 2, kemudian membaca sisa pembagian dari bawah ke atas.</p>
                <h3>Contoh</h3>
                <p>Ubahlah bilangan desimal 13 menjadi bilangan biner.</p>
                <table>
                    <tr><th>Pembagian</th><th>Hasil</th><th>Sisa</th></tr>
                    <tr><td>13 ÷ 2</td><td>6</td><td>1</td></tr>
                    <tr><td>6 ÷ 2</td><td>3</td><td>0</td></tr>
                    <tr><td>3 ÷ 2</td><td>1</td><td>1</td></tr>
                    <tr><td>1 ÷ 2</td><td>0</td><td>1</td></tr>
                </table>
                <p>Baca sisa dari bawah ke atas, sehingga diperoleh:</p>
                <div class="rumus-math">\\[(13)_{10}=(1101)_2\\]</div>
            `
        },
        {
            judul: "5. Logika Boolean",
            isi: `
                <p>Aljabar Boolean adalah sistem matematika yang menggunakan dua nilai, yaitu 0 dan 1, serta operasi logika.</p>
                <p>Dalam komputer, nilai 0 dan 1 sering digunakan untuk merepresentasikan dua keadaan, misalnya mati dan hidup.</p>
                <h3>Operasi dasar</h3>
                <ul>
                    <li>AND: menghasilkan 1 jika kedua input bernilai 1.</li>
                    <li>OR: menghasilkan 1 jika setidaknya satu input bernilai 1.</li>
                    <li>NOT: membalik nilai input.</li>
                </ul>
                <p>Aljabar Boolean digunakan dalam rangkaian digital, sistem kendali, dan pemrosesan kondisi dalam program.</p>
            `
        },
        {
            judul: "6. Algoritma dan Matematika",
            isi: `
                <p>Algoritma adalah urutan langkah-langkah logis dan sistematis untuk menyelesaikan suatu masalah.</p>
                <p>Matematika membantu merancang algoritma melalui perhitungan, logika, pola, dan analisis efisiensi.</p>
                <h3>Contoh algoritma menghitung luas persegi panjang</h3>
                <ol>
                    <li>Mulai.</li>
                    <li>Masukkan nilai panjang.</li>
                    <li>Masukkan nilai lebar.</li>
                    <li>Hitung luas = panjang × lebar.</li>
                    <li>Tampilkan hasil.</li>
                    <li>Selesai.</li>
                </ol>
                <h3>Contoh kode JavaScript</h3>
                <pre><code>const panjang = 8;
const lebar = 5;
const luas = panjang * lebar;

console.log("Luas:", luas);</code></pre>
                <p>Hasil perhitungan adalah 40 satuan persegi.</p>
            `
        },
        {
            judul: "7. Matematika dalam Pemrograman",
            isi: `
                <p>Pemrograman menggunakan konsep matematika untuk melakukan operasi dan menentukan hasil berdasarkan kondisi tertentu.</p>
                <h3>A. Operasi aritmetika</h3>
                <p>Penjumlahan, pengurangan, perkalian, pembagian, dan sisa bagi digunakan dalam berbagai program.</p>
                <h3>B. Perbandingan</h3>
                <p>Operator perbandingan digunakan untuk membandingkan dua nilai, misalnya lebih besar, lebih kecil, atau sama dengan.</p>
                <h3>C. Logika</h3>
                <p>Operator AND, OR, dan NOT digunakan untuk menggabungkan atau membalik kondisi.</p>
                <h3>D. Variabel</h3>
                <p>Variabel digunakan untuk menyimpan nilai yang dapat diproses oleh program.</p>
            `
        },
        {
            judul: "8. Matriks dan Pengolahan Data Digital",
            isi: `
                <p>Matriks dapat digunakan untuk merepresentasikan dan mengolah data berbentuk tabel.</p>
                <h3>A. Pengolahan citra</h3>
                <p>Gambar digital dapat direpresentasikan sebagai kumpulan piksel. Pada gambar skala abu-abu, setiap piksel dapat diwakili oleh nilai intensitas.</p>
                <h3>B. Grafika komputer</h3>
                <p>Matriks digunakan dalam transformasi objek, seperti rotasi, translasi, dan perubahan ukuran.</p>
                <h3>C. Analisis data</h3>
                <p>Data berbentuk baris dan kolom dapat diolah dengan operasi matriks untuk membantu analisis.</p>
            `
        },
        {
            judul: "9. Statistika dalam Teknologi Informasi",
            isi: `
                <p>Statistika digunakan untuk mengumpulkan, mengolah, menganalisis, dan menyajikan data.</p>
                <h3>Contoh penggunaan</h3>
                <ul>
                    <li>Menganalisis jumlah pengunjung sebuah situs web.</li>
                    <li>Mengukur rata-rata waktu pengguna memakai aplikasi.</li>
                    <li>Menganalisis hasil survei pengguna.</li>
                    <li>Mengamati pola penggunaan layanan digital.</li>
                </ul>
                <h3>Rumus rata-rata</h3>
                <div class="rumus-math">\\[\\bar{x}=\\frac{\\sum x}{n}\\]</div>
                <p>Keterangan: Σx adalah jumlah seluruh data dan n adalah banyaknya data.</p>
                <h3>Contoh</h3>
                <p>Data pengunjung selama tiga hari adalah 10, 20, dan 30 orang.</p>
                <div class="rumus-math">\\[\\bar{x}=\\frac{10+20+30}{3}=20\\]</div>
                <p>Rata-rata pengunjung adalah 20 orang per hari.</p>
            `
        },
        {
            judul: "10. Rangkuman Matematika dalam Teknologi Informasi",
            isi: `
                <ul>
                    <li>Matematika menjadi dasar berbagai proses komputasi.</li>
                    <li>Sistem bilangan biner menggunakan angka 0 dan 1.</li>
                    <li>Aljabar Boolean digunakan dalam operasi logika digital.</li>
                    <li>Algoritma menyusun langkah penyelesaian masalah secara sistematis.</li>
                    <li>Operasi matematika digunakan dalam pemrograman.</li>
                    <li>Matriks digunakan dalam pengolahan citra dan data.</li>
                    <li>Statistika membantu menganalisis data digital.</li>
                </ul>
                <p>Penguasaan konsep matematika membantu mahasiswa memahami dasar pengembangan perangkat lunak dan teknologi informasi.</p>
            `
        }
    ],

    kuis: [
        q("Sistem bilangan biner menggunakan angka ...", [
            "0 dan 1",
            "0 sampai 7",
            "0 sampai 9",
            "1 sampai 10"
        ], 0, "Sistem biner hanya menggunakan dua simbol, yaitu 0 dan 1."),

        q("Berapakah bentuk biner dari bilangan desimal 13?", [
            "1010",
            "1101",
            "1110",
            "1001"
        ], 1, "Bilangan 13 dalam biner adalah 1101 karena 8 + 4 + 1 = 13."),

        q("Aljabar Boolean menggunakan nilai dasar ...", [
            "0 dan 1",
            "1 dan 2",
            "2 dan 3",
            "5 dan 10"
        ], 0, "Aljabar Boolean menggunakan dua nilai logika, yaitu 0 dan 1."),

        q("Apa yang dimaksud dengan algoritma?", [
            "Urutan langkah logis untuk menyelesaikan masalah",
            "Kumpulan gambar pada komputer",
            "Perangkat keras komputer",
            "Bahasa untuk menggambar"
        ], 0, "Algoritma adalah urutan langkah sistematis untuk menyelesaikan suatu masalah."),

        q("Rata-rata dari data 10, 20, dan 30 adalah ...", [
            "10",
            "15",
            "20",
            "30"
        ], 2, "Rata-rata = (10 + 20 + 30) ÷ 3 = 20.")
    ]
}

];

// ==========================================
// MENGHUBUNGKAN ELEMEN HTML
// ==========================================

const areaMateri = document.getElementById("materi");
const detailMateri = document.getElementById("detail-materi");
// ==========================================
// PROGRES BELAJAR
// ==========================================

let materiDipelajari = new Set(
    JSON.parse(localStorage.getItem("materiDipelajari") || "[]")
);

function perbaruiProgres() {
    const total = daftarMateri.length;
    const jumlah = materiDipelajari.size;
    const persen = (jumlah / total) * 100;

    const jumlahProgres = document.getElementById("jumlah-progres");
    const barProgres = document.getElementById("bar-progres");
    const teksProgres = document.getElementById("teks-progres");

    if (jumlahProgres) {
        jumlahProgres.textContent = `${jumlah}/${total}`;
    }

    if (barProgres) {
        barProgres.style.width = `${persen}%`;
    }

    if (teksProgres) {
        teksProgres.textContent = jumlah === total
            ? "Hebat! Semua materi sudah kamu pelajari!"
            : `Kamu sudah mempelajari ${jumlah} dari ${total} materi.`;
    }
}

function tandaiMateriDipelajari(index) {
    materiDipelajari.add(index);
    localStorage.setItem(
        "materiDipelajari",
        JSON.stringify([...materiDipelajari])
    );

    perbaruiProgres();
}


// ==========================================
// MENAMPILKAN DAFTAR MATERI
// ==========================================


function tampilkanDaftarMateri() {
    areaMateri.innerHTML = daftarMateri.map((materi, index) => `
        <div class="materi-card">
            ${materiDipelajari.has(index)
                ? '<span class="status-selesai">✓ Sudah Dipelajari</span>'
                : ''}
            <h3>${materi.judul}</h3>
            <p>${materi.deskripsi}</p>
            <button onclick="tampilkanMateri(${index})">
                Pelajari Materi
            </button>
        </div>
    `).join("");
}



// ==========================================
// MENAMPILKAN MATERI DAN KUIS
// ==========================================

function tampilkanMateri(index) {
    const materi = daftarMateri[index];
    if (!materi || !detailMateri) return;
        tandaiMateriDipelajari(index);

    const isiSubmateri = materi.submateri.map((sub, nomor) => `
        <section class="submateri">
            <h3>${sub.judul}</h3>
            <div class="isi-submateri">
                ${sub.isi}
            </div>
        </section>
    `).join("");

    const isiKuis = materi.kuis.map((soal, nomor) => `
        <div class="quiz-question">
            <h4>${nomor + 1}. ${soal.soal}</h4>

            <div class="quiz-options">
                ${soal.pilihan.map((pilihan, pilihanIndex) => `
                    <label>
                        <input
                            type="radio"
                            name="jawaban-${nomor}"
                            value="${pilihanIndex}"
                        >
                        ${pilihan}
                    </label>
                `).join("")}
            </div>

            <div id="feedback-${nomor}" class="quiz-feedback"></div>
        </div>
    `).join("");

    detailMateri.innerHTML = `
        <div class="detail-header">
            <h2>${materi.judul}</h2>
            <p>${materi.deskripsi}</p>
        </div>

        <div class="isi-materi">
            ${isiSubmateri}
        </div>

        <div class="quiz-section">
            <h2>Evaluasi dan Kuis</h2>
            <p>Jawablah semua pertanyaan berikut untuk mengukur pemahamanmu.</p>

            ${isiKuis}

            <div class="quiz-actions">
                <button id="tombol-periksa">
                    Periksa Jawaban
                </button>

                <button id="tombol-reset">
                    Ulangi Kuis
                </button>
            </div>

            <div id="hasil-kuis" class="quiz-result"></div>
        </div>

        <button id="tombol-kembali">
            ← Kembali ke Daftar Materi
        </button>
    `;

    detailMateri.style.display = "block";

    document.querySelector(".daftar-section").style.display = "none";

    detailMateri.scrollIntoView({ behavior: "smooth" });

    if (window.MathJax && window.MathJax.typesetPromise) {
        MathJax.typesetPromise([detailMateri]).catch(error => {
            console.error("MathJax error:", error);
        });
    }
}


// ==========================================
// MEMERIKSA JAWABAN SECARA LANGSUNG
// ==========================================

function periksaSatuJawaban(index, nomor) {
    const materi = daftarMateri[index];
    if (!materi || !materi.kuis[nomor]) return;

    const soal = materi.kuis[nomor];
    const pilihan = document.querySelector(
        `input[name="jawaban-${nomor}"]:checked`
    );
    const feedback = document.getElementById(`feedback-${nomor}`);

    if (!pilihan || !feedback) return;

    if (Number(pilihan.value) === soal.benar) {
        feedback.innerHTML = `
            <p><b>✓ Jawaban benar!</b> ${soal.bahas}</p>
        `;
        feedback.className = "quiz-feedback benar";
    } else {
        feedback.innerHTML = `
            <p><b>✗ Jawaban belum tepat.</b></p>
            <p>Jawaban yang benar:
                <b>${soal.pilihan[soal.benar]}</b>.
            </p>
            <p>${soal.bahas}</p>
        `;
        feedback.className = "quiz-feedback salah";
    }

    perbaruiHasilKuis(index);
}


// ==========================================
// MENGHITUNG NILAI KUIS
// ==========================================

function perbaruiHasilKuis(index) {
    const materi = daftarMateri[index];
    if (!materi) return;

    let benar = 0;
    let salah = 0;
    let dijawab = 0;

    materi.kuis.forEach((soal, nomor) => {
        const pilihan = document.querySelector(
            `input[name="jawaban-${nomor}"]:checked`
        );

        if (!pilihan) return;

        dijawab++;

        if (Number(pilihan.value) === soal.benar) {
            benar++;
        } else {
            salah++;
        }
    });

    const hasil = document.getElementById("hasil-kuis");
    if (!hasil) return;

    if (dijawab < materi.kuis.length) {
        hasil.innerHTML = `
            <h3>Hasil Sementara</h3>
            <p>Soal dijawab:
                <strong>${dijawab} dari ${materi.kuis.length}</strong>
            </p>
            <p>Benar: <strong>${benar}</strong></p>
            <p>Salah: <strong>${salah}</strong></p>
            <p>Jawab semua soal untuk melihat nilai akhir.</p>
        `;
        return;
    }

    const nilai = Math.round(
        (benar / materi.kuis.length) * 100
    );

    hasil.innerHTML = `
        <h3>Hasil Akhir Kuis</h3>
        <p>Jumlah soal:
            <strong>${materi.kuis.length}</strong>
        </p>
        <p>Jawaban benar:
            <strong>${benar}</strong>
        </p>
        <p>Jawaban salah:
            <strong>${salah}</strong>
        </p>
        <p>Nilai akhir:
            <strong>${nilai}</strong>
        </p>

        <p>
            ${nilai >= 80
                ? "Sangat baik! Terus pertahankan pemahamanmu."
                : nilai >= 60
                    ? "Cukup baik. Pelajari kembali bagian yang belum dipahami."
                    : "Jangan menyerah. Pelajari kembali materi dan coba lagi."
            }
        </p>
    `;
}


// ==========================================
// MEMERIKSA SEMUA JAWABAN
// ==========================================

function periksaJawaban(index) {
    const materi = daftarMateri[index];
    if (!materi) return;

    materi.kuis.forEach((soal, nomor) => {
        const pilihan = document.querySelector(
            `input[name="jawaban-${nomor}"]:checked`
        );

        const feedback = document.getElementById(`feedback-${nomor}`);

        if (!pilihan) {
            if (feedback) {
                feedback.innerHTML = `
                    <p>Silakan pilih salah satu jawaban.</p>
                `;
                feedback.className = "quiz-feedback salah";
            }
        } else {
            periksaSatuJawaban(index, nomor);
        }
    });

    perbaruiHasilKuis(index);
}


// ==========================================
// MENGULANGI KUIS
// ==========================================

function ulangiKuis(index) {
    tampilkanMateri(index);
}


// ==========================================
// TOMBOL KEMBALI DAN TOMBOL KUIS
// ==========================================

if (detailMateri) {

    // Menampilkan benar atau salah setelah memilih jawaban.
    detailMateri.addEventListener("change", function(event) {
        if (!event.target.matches(
            'input[type="radio"][name^="jawaban-"]'
        )) return;

        const judulAktif =
            detailMateri.querySelector(".detail-header h2");

        const index = daftarMateri.findIndex(
            materi => materi.judul === judulAktif.textContent
        );

        const nomor = Number(
            event.target.name.replace("jawaban-", "")
        );

        periksaSatuJawaban(index, nomor);
    });

    detailMateri.addEventListener("click", function(event) {
        const tombol = event.target.closest("button");
        if (!tombol) return;

        const judulAktif =
            detailMateri.querySelector(".detail-header h2");

        const index = daftarMateri.findIndex(
            materi => materi.judul === judulAktif.textContent
        );

        if (tombol.id === "tombol-kembali") {
            detailMateri.style.display = "none";

            document.querySelector(".daftar-section").style.display = "block";

            document.querySelector(".daftar-section").scrollIntoView({
                behavior: "smooth"
            });
        }

        if (tombol.id === "tombol-periksa") {
            periksaJawaban(index);
        }

        if (tombol.id === "tombol-reset") {
            ulangiKuis(index);
        }
    });
}


// ==========================================
// MENJALANKAN WEBSITE
// ==========================================


document.addEventListener("DOMContentLoaded", function() {
    tampilkanDaftarMateri();
    perbaruiProgres();

    if (detailMateri) {
        detailMateri.style.display = "none";
    }

    console.log("MATH LEARNING berhasil dijalankan.");
});

document.addEventListener("DOMContentLoaded", function() {
    tampilkanDaftarMateri();
    perbaruiProgres();

    if (detailMateri) {
        detailMateri.style.display = "none";
    }

    console.log("MATH LEARNING berhasil dijalankan.");
});

// ==========================================
// AKHIR DATA MATERI
// ==========================================

