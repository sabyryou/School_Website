document.addEventListener("DOMContentLoaded", () => {

// ==============================
// DOKUMENTASI - FRONTEND
// ==============================

const documentContainer =
    document.getElementById("documentList");

const latestDocuments =
    document.getElementById("latestDocuments");


// ==============================
// DOKUMEN HTML / DASHBOARD
// ==============================

if (documentContainer || latestDocuments) {

    fetch("api/dokumentasi.php")

        .then(response => {

            console.log(
                "STATUS DOKUMENTASI FRONTEND:",
                response.status
            );

            return response.json();

        })

        .then(data => {

            console.log(
                "DATA DOKUMENTASI FRONTEND:",
                data
            );


            // ==========================
            // DOKUM.HTML
            // ==========================

            if (documentContainer) {

                documentContainer.innerHTML = "";

                data.forEach(doc => {

                    const item =
                        document.createElement("article");

                    item.className =
                        "document-card";

                    item.innerHTML = `
                        <span class="document-label">
                            Dokumentasi
                        </span>

                        <h2>
                            ${doc.judul}
                        </h2>

                        <p>
                            ${doc.deskripsi}
                        </p>

                        <a
                            href="${doc.link}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Buka Google Drive →
                        </a>
                    `;

                    documentContainer.appendChild(item);

                });

            }


            // ==========================
            // INDEX.HTML
            // ==========================

            if (latestDocuments) {

                latestDocuments.innerHTML = "";

                // Dashboard cuma tampilkan 3 terbaru
                data.slice(0, 3).forEach(doc => {

                    const item =
                        document.createElement("article");

                    item.className =
                        "document-card";

                    item.innerHTML = `
                        <span class="document-label">
                            Dokumentasi
                        </span>

                        <h3>
                            ${doc.judul}
                        </h3>

                        <p>
                            ${doc.deskripsi}
                        </p>

                        <a
                            href="${doc.link}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Buka Google Drive →
                        </a>
                    `;

                    latestDocuments.appendChild(item);

                });

            }

        })

        .catch(error => {

            console.error(
                "ERROR DOKUMENTASI FRONTEND:",
                error
            );

        });

}

// ==============================
// ADMIN - CREATE ARTIKEL
// ==============================

const articleForm =
    document.getElementById("articleForm");

if (articleForm) {

    articleForm.addEventListener("submit", (e) => {

        e.preventDefault();

        console.log("FORM CREATE DIKLIK");

        const judul =
            document.getElementById("judul").value;

        const isi =
            document.getElementById("isi").value;

        const formData = new FormData();

        formData.append("judul", judul);
        formData.append("isi", isi);

        fetch("api/artikel+create.php", {
            method: "POST",
            body: formData
        })

        .then(response => {

            console.log(
                "STATUS CREATE:",
                response.status
            );

            return response.json();

        })

        .then(data => {

            console.log(
                "HASIL CREATE:",
                data
            );

            const message =
                document.getElementById("formMessage");
                if (data.status) {

    message.textContent =
        "Artikel berhasil ditambahkan!";

    articleForm.reset();

    loadAdminArticles();

}
             else {

                message.textContent =
                    data.message;

            }

        })

        .catch(error => {

            console.error(
                "ERROR CREATE:",
                error
            );

        });

    });

}

// ==============================
// ADMIN - DAFTAR ARTIKEL
// ==============================

const adminArticleList =
    document.getElementById("adminArticleList");


function loadAdminArticles() {

    if (!adminArticleList) {
        return;
    }

    fetch("api/artikel.php")

        .then(response => {

            console.log(
                "STATUS ADMIN:",
                response.status
            );

            return response.json();

        })

        .then(data => {

            console.log(
                "DATA ADMIN:",
                data
            );

            adminArticleList.innerHTML = "";

            data.forEach(article => {

                const item =
                    document.createElement("div");

                item.className =
                    "admin+article-item";

                item.innerHTML = `

                    <h3>
                        ${article.judul}
                    </h3>

                    <p>
                        ${article.isi}
                    </p>

                    <small>
                        ${article.tanggal}
                    </small>

                    <br><br>

                    <button
                        class="edit-btn"
                        data-id="${article.id}"
                    >
                        EDIT
                    </button>

                    <button
                        class="delete-btn"
                        data-id="${article.id}"
                    >
                        HAPUS
                    </button>

                    <hr>

                `;

                adminArticleList.appendChild(item);

            });

        })

        .catch(error => {

            console.error(
                "ERROR DATA ADMIN:",
                error
            );

        });
}


// Jalankan pertama kali
loadAdminArticles();

// ==============================
// ADMIN - EDIT & DELETE
// ==============================

if (adminArticleList) {

    adminArticleList.addEventListener(
        "click",
        (e) => {

            // ==========================
            // EDIT
            // ==========================

            if (
                e.target.classList.contains(
                    "edit-btn"
                )
            ) {

                const id =
                    e.target.dataset.id;

                const judulBaru =
                    prompt(
                        "Masukkan judul baru:"
                    );

                if (judulBaru === null) {
                    return;
                }


                const isiBaru =
                    prompt(
                        "Masukkan isi baru:"
                    );

                if (isiBaru === null) {
                    return;
                }


                const formData =
                    new FormData();

                formData.append(
                    "id",
                    id
                );

                formData.append(
                    "judul",
                    judulBaru
                );

                formData.append(
                    "isi",
                    isiBaru
                );


                fetch(
                    "api/artikel+update.php",
                    {
                        method: "POST",
                        body: formData
                    }
                )

                    .then(response => {

                        console.log(
                            "STATUS UPDATE:",
                            response.status
                        );

                        return response.json();

                    })

                    .then(data => {

                        console.log(
                            "HASIL UPDATE:",
                            data
                        );

                        if (data.status) {

                            alert(
                                "Artikel berhasil diedit!"
                            );

                            loadAdminArticles();

                        } else {

                            alert(
                                data.message
                            );

                        }

                    })

                    .catch(error => {

                        console.error(
                            "ERROR UPDATE:",
                            error
                        );

                    });

            }


            // ==========================
            // DELETE
            // ==========================

            if (
                e.target.classList.contains(
                    "delete-btn"
                )
            ) {

                const id =
                    e.target.dataset.id;


                const yakin =
                    confirm(
                        "Yakin ingin menghapus artikel ini?"
                    );


                if (!yakin) {
                    return;
                }


                const formData =
                    new FormData();

                formData.append(
                    "id",
                    id
                );


                fetch(
                    "api/artikel+delete.php",
                    {
                        method: "POST",
                        body: formData
                    }
                )

                    .then(response => {

                        console.log(
                            "STATUS DELETE:",
                            response.status
                        );

                        return response.json();

                    })

                    .then(data => {

                        console.log(
                            "HASIL DELETE:",
                            data
                        );

                        if (data.status) {

                            alert(
                                "Artikel berhasil dihapus!"
                            );

                            loadAdminArticles();

                        } else {

                            alert(
                                data.message
                            );

                        }

                    })

                    .catch(error => {

                        console.error(
                            "ERROR DELETE:",
                            error
                        );

                    });

            }

        }
    );

}

    // ==============================
    // ARTIKEL DARI MYSQL
    // ==============================

    fetch("api/artikel.php")
        .then(response => {
            console.log("STATUS:", response.status);
            return response.json();
        })
        .then(data => {

            console.log("DATA DARI MYSQL:", data);

            const latestArticles =
                document.getElementById("latestArticles");

            console.log("CONTAINER:", latestArticles);

            if (!latestArticles) {
                console.log("latestArticles tidak ditemukan");
                return;
            }

            latestArticles.innerHTML = "";

            data.forEach(article => {

                console.log("RENDER ARTIKEL:", article.judul);

                const card = document.createElement("article");

                card.className = "article-card";

                card.innerHTML = `
                    <div class="article-image"></div>

                    <div class="article-content">

                        <span class="article-category">
                            Artikel OSIS
                        </span>

                        <h3>
                            ${article.judul}
                        </h3>

                        <p>
                            ${article.isi}
                        </p>

                        <a href="artikel+detail.html?id=${article.id}">
                            Baca Selengkapnya →
                        </a>

                    </div>
                `;

                latestArticles.appendChild(card);
            });
        })
        .catch(error => {
            console.error("ERROR:", error);
        });


    // ==============================
    // NAVBAR
    // ==============================

    const dashboardLinks = document.querySelectorAll(
        'a[href="index.html"]'
    );

    dashboardLinks.forEach(link => {

        link.addEventListener("click", (e) => {

            e.preventDefault();

            window.location.href = "index.html";

        });

    });


    // ==============================
    // DATA CONTOH
    // NANTI DATA INI DARI MYSQL
    // ==============================



    // ==============================
    // DOKUMENTASI
    // ==============================

    const documents = [

        {
            id: 1,
            title: "Dokumentasi Program Kerja",
            subtitle: "Kumpulan dokumentasi kegiatan OSIS",
            gdrive: "https://drive.google.com/"
        },

        {
            id: 2,
            title: "Dokumentasi Pentas Seni",
            subtitle: "Dokumentasi lengkap kegiatan pentas seni",
            gdrive: "https://drive.google.com/"
        }

    ];


    // ==============================
    // DIVISI
    // ==============================

    const divisions = [

        {
            id: 1,
            name: "Bidang 1",

            content: `
                <p>
                    Bidang yang berfokus dan mengembangkan aspek keagamaan 
                    seperti ibadah dan akhlak. 
                </p>
            `
        },

        {
            id: 2,
            name: "Bidang 2",

            content: `
                <p>
                    Bidang osis yang berfokus pada budi pekerti luhur serta 
                    berakhlak mulia. Di dalamnya terdapat nilai dan norma 
                    yang menjadi pegangan hidup bagi seorang siswa/i dalam bermasyarakat.
                </p>
            `
        },

        {
            id: 3,
            name: "Bidang 3",

            content: `
                <p>
                    Bidang yang berfokus pada pembinaan kepribadian unggul, 
                    wawasan kebangsaan, dan bela negara. Dengan adanya 
                    bidang ini diharapkan siswa-siswi SMA Laboratorium UPI Cibiru 
                    dapat menjadi siswa-siswi yang mempunyai rasa cinta tanah air, 
                    berkepribadian unggul, dan bela negara. 
                </p>
            `
        },
        {
            id: 4,
            name: "Bidang 4",

            content: `
                <p>
                    Bidang OSIS yang berfokus pada ilmu akademik dan non akademik, 
                    seperti olahraga dan seni. Fungsi dari sekbid ini ialah
                    membina peningkatan  prestasi akademik dan non akademik, 
                    menumbuhkan nilai apresiasi terhadap seni dan olahraga, 
                    serta mengoptimalkan manfaat sumber ilmu di lingkungan sekolah.
                </p>
            `
        },{
            id: 5,
            name: "Bidang 5",

            content: `
                <p>
                    Seksi Bidang 5 adalah bidang OSIS yang fokus pada pembinaan demokrasi,
                    hak asasi manusia, pendidikan politik, lingkungan hidup, kepekaan, 
                    dan toleransi sosial dalam konteks masyarakat yang beragam.
                </p>
            `
        },{
            id: 6,
            name: "Bidang 6",

            content: `
                <p>
                    Seksi bidang 6 merupakan bidang yang berfokus untuk 
                    membantu menyalurkan kekreativitasan siswa/i-nya.
                </p>
            `
        },{
            id: 7,
            name: "Bidang 7",

            content: `
                <p>
                    Sekbid 7 OSIS bertanggung jawab dalam kebugaran jasmani 
                    dan kesehatan di lingkungan sekolah. Tugas utamanya adalah 
                    mengajak dan membiasakan siswa untuk hidup sehat dan aktif.
                    Kegiatan yang biasanya dilakukan  berupa senam rutin dan jumat bersih.
                </p>
            `
        },{
            id: 8,
            name: "Bidang 8",

            content: `
                <p>
                    OSIS bidang 8 ialah bidang yang berfokus pada kegiatan 
                    non akademik yaitu kesenian, sastra, dan budaya. 
                    Dengan adanya bidang ini diharapkan siswa/i 
                    SMA laboratorium upi cibiru dapat menjadi siswa-siswi 
                    yang lebih kreatif dalam kegiatan seni dan budaya.
                </p>
            `
        },{
            id: 9,
            name: "Bidang 9",

            content: `
                <p>
                    Bidang yang bertanggung jawab dalam menyampaikan informasi, 
                    mendokumentasikan kegiatan, serta mengelola media komunikasi internal 
                    dan eksternal OSIS.
                </p>
            `
        },{
            id: 10,
            name: "Bidang 10",

            content: `
                <p>
                    Bidang yang bertujuan untuk mengembangkan keterampilan 
                    siswa dalam berkomunikasi Bahasa Inggris.
                </p>
            `
        }

    ];


// ==============================
// HALAMAN ARTIKEL
// ==============================

const articleList =
    document.getElementById("articleList");

if (articleList) {

    fetch("api/artikel.php")
        .then(response => {
            console.log("STATUS ARTIKEL:", response.status);
            return response.json();
        })
        .then(data => {

            console.log("DATA ARTIKEL:", data);

            articleList.innerHTML = "";

            data.forEach(article => {

                const card =
                    document.createElement("article");

                card.className = "article-card";

                card.innerHTML = `
                    <div class="article-image"></div>

                    <div class="article-content">

                        <span class="article-category">
                            Artikel OSIS
                        </span>

                        <h2>
                            ${article.judul}
                        </h2>

                        <p>
                            ${article.isi}
                        </p>

                        <a href="artikel+detail.html?id=${article.id}">
                            Baca Selengkapnya →
                        </a>

                    </div>
                `;

                articleList.appendChild(card);

            });

        })
        .catch(error => {
            console.error("ERROR ARTIKEL:", error);
        });

}

// ==============================
// DETAIL ARTIKEL
// ==============================

const articleDetail =
    document.getElementById("articleDetail");

if (articleDetail) {

    const params =
        new URLSearchParams(window.location.search);

    const id =
        params.get("id");

    console.log("ID ARTIKEL:", id);

    fetch(`api/artikel+detail.php?id=${id}`)
        .then(response => {

            console.log(
                "STATUS DETAIL:",
                response.status
            );

            return response.json();
        })
        .then(article => {

            console.log(
                "DATA DETAIL:",
                article
            );

            if (!article) {

                articleDetail.innerHTML = `
                    <h1>Artikel tidak ditemukan</h1>

                    <p>
                        Artikel yang kamu cari tidak tersedia.
                    </p>
                `;

                return;
            }

            articleDetail.innerHTML = `

                <span class="article-category">
                    Artikel OSIS
                </span>

                <h1>
                    ${article.judul}
                </h1>

                <p>
                    ${article.isi}
                </p>

                <small>
                    ${article.tanggal}
                </small>

            `;
        })
        .catch(error => {

            console.error(
                "ERROR DETAIL:",
                error
            );

        });

}

    // ==============================
    // DOKUMENTASI
    // ==============================

    const documentList =
        document.getElementById("documentList");

    if (documentList) {

        documentList.innerHTML = "";

        documents.forEach(documentItem => {

            const card =
                document.createElement("article");

            card.className = "document-card";

            card.setAttribute(
                "data-id",
                documentItem.id
            );

            card.innerHTML = `

                <span class="document-label">
                    Dokumentasi
                </span>

                <h2>
                    ${documentItem.title}
                </h2>

                <p>
                    ${documentItem.subtitle}
                </p>

                <a
                    href="${documentItem.gdrive}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Buka Google Drive →
                </a>

            `;


            // CLICK CARD

            card.addEventListener("click", (e) => {

                if (e.target.tagName === "A") {
                    return;
                }

                window.open(
                    documentItem.gdrive,
                    "_blank"
                );

            });


            documentList.appendChild(card);

        });

    }


    // ==============================
    // DIVISI
    // ==============================

    const divisionList =
        document.getElementById("divisionList");

    if (divisionList) {

        divisionList.innerHTML = "";

        divisions.forEach((division, index) => {

            const card =
                document.createElement("article");

            card.className = "division-detail";

            card.setAttribute(
                "data-id",
                division.id
            );

            card.innerHTML = `

                <span class="division-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <h2>
                    ${division.name}
                </h2>

                <div class="division-content">
                    ${division.content}
                </div>

            `;

            divisionList.appendChild(card);

        });

    }


    // ==============================
    // SCROLL KE TAB
    // ==============================

    const sectionLinks =
        document.querySelectorAll("[data-scroll]");

    sectionLinks.forEach(link => {

        link.addEventListener("click", (e) => {

            e.preventDefault();

            const target =
                document.getElementById(
                    link.dataset.scroll
                );

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

});