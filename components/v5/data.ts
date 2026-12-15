export type Pair = readonly [id: string, en: string];
export interface Project {
  slug:string; client:string; title:string; stack:string[];
  context:Pair; contribution:Pair; result:Pair; steps:Pair[]; demo?:string; videoId?:string;
}
export const projects: Project[] = [
  {
    "slug": "banking",
    "client": "BNI",
    "title": "Banking Operations",
    "stack": [
      "C#",
      "ASP.NET Core",
      "SQL Server",
      "EF Core",
      "JavaScript",
      "jQuery",
      "UiPath"
    ],
    "context": [
      "Tim operasional perlu melacak posisi transaksi di setiap tahap persetujuan.",
      "Operations staff need to see where a transaction stands at each approval step."
    ],
    "contribution": [
      "Saya mengembangkan halaman monitoring dengan Razor dan JavaScript serta REST API dengan C#. Untuk pekerjaan rutin, saya menghubungkan aplikasi dengan UiPath Orchestrator.",
      "I built the monitoring interface with Razor and JavaScript, developed REST APIs in C# and integrated the application with UiPath Orchestrator for routine tasks."
    ],
    "result": [
      "Tim dapat memeriksa status transaksi dan melihat tahap persetujuan yang masih berjalan. Saya juga menguji perubahan dan menyiapkan dokumentasi untuk rilis.",
      "Staff can check the current status and see which approval is pending. I also tested changes and prepared release documentation."
    ],
    "steps": [
      [
        "Transaksi",
        "Transaction"
      ],
      [
        "Review",
        "Review"
      ],
      [
        "Approval",
        "Approval"
      ]
    ]
  },
  {
    "slug": "approval",
    "client": "Trakindo • PT IForce",
    "title": "Centralized Approval",
    "stack": [
      "REST API",
      "SQL Server",
      "Authentication"
    ],
    "context": [
      "Sebelumnya, pengguna harus login ke beberapa aplikasi untuk memeriksa pengajuan.",
      "Reviewers used to sign in to multiple applications to check requests."
    ],
    "contribution": [
      "Bersama tim IForce, saya menyatukan daftar pengajuan di satu dashboard. Saya menulis query SQL Server, mengintegrasikan REST API, serta menangani autentikasi dan hak akses.",
      "At IForce I helped combine requests in one dashboard. I wrote SQL Server queries, integrated REST APIs and handled sign-in and access controls."
    ],
    "result": [
      "Dengan satu kali login, pengguna bisa meninjau pengajuan, memantau status secara real time, dan melihat riwayat approval.",
      "With one sign-in, reviewers can check requests, track status in real time and review approval history."
    ],
    "steps": [
      [
        "Aplikasi",
        "Apps"
      ],
      [
        "Dashboard",
        "Dashboard"
      ],
      [
        "Riwayat",
        "History"
      ]
    ]
  },
  {
    "slug": "catatin",
    "client": "Personal",
    "title": "Catatin",
    "stack": [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Supabase",
      "Vitest",
      "Playwright"
    ],
    "context": [
      "Pengeluaran dari beberapa dompet membuat sisa anggaran bulanan sulit dipantau.",
      "It’s hard to see what’s left in a monthly budget when spending is split across wallets."
    ],
    "contribution": [
      "Saya membuat ledger untuk mencatat perubahan saldo. Saya juga menerapkan idempotency agar request yang terkirim ulang setelah koneksi terputus hanya diproses sekali.",
      "I built a ledger for balance changes and made writes idempotent so retries after a network failure only count once."
    ],
    "result": [
      "Pengguna bisa memantau saldo setiap dompet, transfer, dan pengeluaran per kategori. Transaksi yang sama tidak mengurangi saldo dua kali.",
      "Users can track balances, transfers and spending by category. Retrying the same transaction does not debit the wallet twice."
    ],
    "steps": [
      [
        "Dompet",
        "Wallet"
      ],
      [
        "Transfer",
        "Transfer"
      ],
      [
        "Saldo",
        "Balance"
      ]
    ],
    "demo": "https://catatin-henna.vercel.app/",
    "videoId": "zu1wbPhqa2g"
  },
  {
    "slug": "lagakami",
    "client": "Personal",
    "title": "LAGAKAMI",
    "stack": [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Prisma",
      "Supabase"
    ],
    "context": [
      "Panitia voli perlu menyusun bagan yang mempertimbangkan jumlah tim dan afiliasinya.",
      "Volleyball organizers need a draw that accounts for both team count and affiliation."
    ],
    "contribution": [
      "Saya membuat algoritma pengundian sistem gugur yang menangani bye. Dengan 14 tim, misalnya, 12 tim bertanding di babak pertama dan dua tim langsung masuk perempat final.",
      "I wrote a knockout bracket generator that handles byes. With 14 teams, 12 play in the first round and two advance straight to the quarterfinals."
    ],
    "result": [
      "Panitia bisa membuka pendaftaran, menjadwalkan laga, dan memasukkan skor. Bagan diperbarui sesuai hasil pertandingan.",
      "Organizers can register teams, schedule matches and enter scores. The bracket updates as results come in."
    ],
    "steps": [
      [
        "Pendaftaran",
        "Registration"
      ],
      [
        "Bagan",
        "Draw"
      ],
      [
        "Final",
        "Final"
      ]
    ],
    "demo": "https://lagakami.vercel.app/"
  },
  {
    "slug": "medical",
    "client": "Syntech",
    "title": "Medical Case Management",
    "stack": [
      ".NET",
      "Go",
      "SQL Server",
      "REST API"
    ],
    "context": [
      "Tim medis perlu mengikuti perkembangan kasus sejak pasien masuk hingga pulang.",
      "Case managers need to follow each case from admission to discharge."
    ],
    "contribution": [
      "Saya menulis dan mengoptimalkan API .NET dan Go untuk empat modul, yaitu Admission, Assessment, Billing, dan Discharge. Data pasien dan laporan billing tersimpan di SQL Server.",
      "I built and optimized .NET and Go APIs for admission, assessment, billing and discharge. SQL Server stores patient records and billing reports."
    ],
    "result": [
      "Petugas dapat meninjau status kasus, aktivitas, dan dokumen pendukung dari satu catatan pasien.",
      "Case managers can review status, activity and supporting documents in a single patient record."
    ],
    "steps": [
      [
        "Admisi",
        "Admit"
      ],
      [
        "Asesmen",
        "Assess"
      ],
      [
        "Tagihan",
        "Bill"
      ]
    ]
  },
  {
    "slug": "insurance",
    "client": "Syntech",
    "title": "Health Insurance Claims",
    "stack": [
      "C#",
      ".NET",
      "SQL Server"
    ],
    "context": [
      "Tim klaim perlu membedakan biaya yang ditanggung polis dan selisih yang dibayar peserta.",
      "Claims staff need to distinguish covered charges from the amount owed by a member."
    ],
    "contribution": [
      "Saya ikut mengembangkan aplikasi web berbasis .NET Core MVC yang mengelola polis, data peserta, serta klaim rawat jalan dan rawat inap.",
      "I helped develop a .NET Core MVC application for policies, enrollment and both inpatient and outpatient claims."
    ],
    "result": [
      "Tim dapat memeriksa manfaat polis saat meninjau tagihan dan memproses beberapa klaim sekaligus.",
      "Staff can check policy benefits against bills and process claims in batches."
    ],
    "steps": [
      [
        "Polis",
        "Policy"
      ],
      [
        "Klaim",
        "Claim"
      ],
      [
        "Pembayaran",
        "Payment"
      ]
    ]
  },
  {
    "slug": "provider",
    "client": "Syntech",
    "title": "Healthcare Provider Portal",
    "stack": [
      "Go",
      "REST API"
    ],
    "context": [
      "Saat pasien datang, petugas harus memeriksa manfaat asuransi sebelum mendaftarkan kunjungan.",
      "Clinic staff need to verify benefits before registering a visit."
    ],
    "contribution": [
      "Saya mengembangkan dua fungsi API dengan Go untuk portal klinik dan rumah sakit rekanan Syntech, yaitu pengecekan manfaat dan registrasi kunjungan.",
      "I wrote Go APIs for two workflows in the Syntech partner portal, benefit verification and visit registration."
    ],
    "result": [
      "Petugas dapat memastikan layanan yang ditanggung dan melanjutkan pendaftaran dari portal yang sama.",
      "Staff can confirm coverage and complete registration in the same portal."
    ],
    "steps": [
      [
        "Peserta",
        "Member"
      ],
      [
        "Manfaat",
        "Coverage"
      ],
      [
        "Registrasi",
        "Register"
      ]
    ]
  }
];
