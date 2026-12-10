import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const modules = [
  {
    title: "Introduction to Web Development",
    slug: "introduction-to-web-development",
    description: "Memahami dasar web, cara kerja internet, dan arsitektur aplikasi web.",
    objectives: [
      "Memahami konsep dasar website dan web application",
      "Memahami client-server architecture",
      "Mengetahui peran frontend dan backend",
    ],
    lesson: {
      title: "How the Web Works",
      slug: "how-the-web-works",
      summary: "Mengenal cara kerja website dari browser hingga server.",
      content: {
        sections: [
          {
            heading: "Apa itu Web Development?",
            body: "Web development adalah proses membangun dan memelihara website atau aplikasi yang berjalan melalui internet maupun jaringan lokal.",
          },
          {
            heading: "Client dan Server",
            body: "Client biasanya berupa browser yang mengirimkan request. Server menerima request, memprosesnya, lalu mengirimkan response.",
            code: "Browser → HTTP Request → Server → HTTP Response → Browser",
            language: "text",
          },
        ],
      },
    },
  },
  {
    title: "HTML Fundamentals",
    slug: "html-fundamentals",
    description: "Mempelajari struktur dasar dokumen HTML dan elemen-elemen fundamental.",
    objectives: [
      "Memahami struktur dokumen HTML",
      "Mengenal elemen dan atribut HTML",
      "Membuat halaman HTML sederhana",
    ],
    lesson: {
      title: "Your First HTML Document",
      slug: "your-first-html-document",
      summary: "Membuat dokumen HTML pertama dan memahami struktur dasarnya.",
      content: {
        sections: [
          {
            heading: "Struktur HTML",
            body: "HTML menggunakan elemen untuk menyusun konten halaman. Dokumen HTML memiliki deklarasi doctype, elemen html, head, dan body.",
            code: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, World!</h1>\n</body>\n</html>",
            language: "html",
          },
        ],
      },
    },
  },
  {
    title: "Semantic HTML",
    slug: "semantic-html",
    description: "Menyusun halaman menggunakan elemen HTML yang memiliki makna semantik.",
    objectives: [
      "Memahami semantic HTML",
      "Mengenal header, nav, main, section, dan footer",
      "Menyusun struktur halaman yang bermakna",
    ],
    lesson: {
      title: "Understanding Semantic Elements",
      slug: "understanding-semantic-elements",
      summary: "Mengenal elemen semantik untuk struktur halaman yang lebih jelas.",
      content: {
        sections: [
          {
            heading: "Apa itu Semantic HTML?",
            body: "Semantic HTML menggunakan elemen berdasarkan makna dan fungsinya, bukan hanya tampilannya.",
            code: "<header>Website Header</header>\n<nav>Navigation</nav>\n<main>\n  <section>\n    <h1>Main Content</h1>\n  </section>\n</main>\n<footer>Website Footer</footer>",
            language: "html",
          },
        ],
      },
    },
  },
  {
    title: "HTML Forms",
    slug: "html-forms",
    description: "Mempelajari form, input, label, dan mekanisme pengiriman data.",
    objectives: [
      "Memahami elemen form",
      "Menggunakan berbagai tipe input",
      "Memahami atribut name, action, dan method",
    ],
    lesson: {
      title: "Building Forms",
      slug: "building-forms",
      summary: "Membuat form sederhana untuk menerima input pengguna.",
      content: {
        sections: [
          {
            heading: "Mengenal Form",
            body: "Form HTML digunakan untuk menerima data dari pengguna dan mengirimkannya untuk diproses.",
            code: "<form action=\"/submit\" method=\"POST\">\n  <label for=\"username\">Username</label>\n  <input id=\"username\" name=\"username\" type=\"text\">\n  <button type=\"submit\">Submit</button>\n</form>",
            language: "html",
          },
        ],
      },
    },
  },
  {
    title: "CSS Fundamentals",
    slug: "css-fundamentals",
    description: "Mempelajari cara memberikan gaya visual pada dokumen HTML.",
    objectives: [
      "Memahami selector dan declaration",
      "Menggunakan properties dan values",
      "Memahami cascade dan specificity dasar",
    ],
    lesson: {
      title: "Introduction to CSS",
      slug: "introduction-to-css",
      summary: "Mengenal sintaks CSS dan cara menerapkannya ke HTML.",
      content: {
        sections: [
          {
            heading: "Sintaks CSS",
            body: "CSS menggunakan selector untuk memilih elemen HTML, kemudian menerapkan deklarasi berupa property dan value.",
            code: "h1 {\n  color: #d4a853;\n  font-size: 2rem;\n  font-weight: 700;\n}",
            language: "css",
          },
        ],
      },
    },
  },
  {
    title: "CSS Layout",
    slug: "css-layout",
    description: "Mengatur tata letak halaman menggunakan box model, Flexbox, dan Grid.",
    objectives: [
      "Memahami CSS box model",
      "Menggunakan Flexbox",
      "Menggunakan CSS Grid",
    ],
    lesson: {
      title: "Understanding CSS Layout",
      slug: "understanding-css-layout",
      summary: "Mengenal dasar pengaturan layout menggunakan CSS.",
      content: {
        sections: [
          {
            heading: "Flexbox",
            body: "Flexbox merupakan sistem layout satu dimensi yang membantu mengatur posisi dan distribusi elemen dalam sebuah container.",
            code: ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}",
            language: "css",
          },
          {
            heading: "CSS Grid",
            body: "CSS Grid merupakan sistem layout dua dimensi yang mengatur elemen dalam baris dan kolom.",
            code: ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1rem;\n}",
            language: "css",
          },
        ],
      },
    },
  },
  {
    title: "Responsive Web Design",
    slug: "responsive-web-design",
    description: "Membuat tampilan website yang beradaptasi dengan berbagai ukuran layar.",
    objectives: [
      "Memahami responsive design",
      "Menggunakan media queries",
      "Menerapkan pendekatan mobile-first",
    ],
    lesson: {
      title: "Making Websites Responsive",
      slug: "making-websites-responsive",
      summary: "Mengenal media query untuk menyesuaikan tampilan berdasarkan ukuran layar.",
      content: {
        sections: [
          {
            heading: "Media Queries",
            body: "Media query memungkinkan CSS menerapkan aturan tertentu berdasarkan karakteristik perangkat, seperti lebar viewport.",
            code: ".container {\n  width: 100%;\n}\n\n@media (min-width: 768px) {\n  .container {\n    max-width: 720px;\n    margin: auto;\n  }\n}",
            language: "css",
          },
        ],
      },
    },
  },
  {
    title: "JavaScript Fundamentals",
    slug: "javascript-fundamentals",
    description: "Mempelajari dasar pemrograman JavaScript untuk membuat halaman interaktif.",
    objectives: [
      "Memahami variabel dan tipe data",
      "Menggunakan conditional dan loop",
      "Memahami function dan DOM dasar",
    ],
    lesson: {
      title: "Getting Started with JavaScript",
      slug: "getting-started-with-javascript",
      summary: "Mengenal variabel, tipe data, dan cara menjalankan JavaScript.",
      content: {
        sections: [
          {
            heading: "Variables",
            body: "Variabel digunakan untuk menyimpan nilai. JavaScript menyediakan const dan let untuk mendeklarasikan variabel.",
            code: "const name = \"Erlang\";\nlet score = 100;\n\nconsole.log(name);\nconsole.log(score);",
            language: "javascript",
          },
        ],
      },
    },
  },
];

async function main() {
  const username = process.env.NOCTIS_OWNER_USERNAME;
  const name = process.env.NOCTIS_OWNER_NAME;
  const password = process.env.NOCTIS_OWNER_PASSWORD;

  if (!username || !name || !password) {
    throw new Error(
      "NOCTIS_OWNER_USERNAME, NOCTIS_OWNER_NAME, and NOCTIS_OWNER_PASSWORD must be set.",
    );
  }

  if (password.length < 12) {
    throw new Error("Owner password must be at least 12 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { username },
    create: {
      username,
      name,
      passwordHash,
    },
    update: {
      name,
    },
  });

  console.log("✓ Owner account ready.");

  const category = await prisma.category.upsert({
    where: { slug: "web-development" },
    create: {
      name: "Web Development",
      slug: "web-development",
    },
    update: {
      name: "Web Development",
    },
  });

  const learningPackage = await prisma.package.upsert({
    where: { slug: "web-development-foundation" },
    create: {
      title: "Web Development Foundation",
      slug: "web-development-foundation",
      description:
        "A foundational learning path covering the essential concepts and technologies of modern web development.",
      level: "beginner",
      status: "active",
      sortOrder: 1,
      estimatedMinutes: 480,
      categoryId: category.id,
    },
    update: {
      title: "Web Development Foundation",
      categoryId: category.id,
    },
  });

  for (const [index, moduleData] of modules.entries()) {
    const module = await prisma.module.upsert({
      where: {
        packageId_slug: {
          packageId: learningPackage.id,
          slug: moduleData.slug,
        },
      },
      create: {
        packageId: learningPackage.id,
        title: moduleData.title,
        slug: moduleData.slug,
        description: moduleData.description,
        objectives: moduleData.objectives,
        sortOrder: index + 1,
        estimatedMinutes: 60,
      },
      update: {
        title: moduleData.title,
        description: moduleData.description,
        objectives: moduleData.objectives,
        sortOrder: index + 1,
      },
    });

    await prisma.lesson.upsert({
      where: {
        moduleId_slug: {
          moduleId: module.id,
          slug: moduleData.lesson.slug,
        },
      },
      create: {
        moduleId: module.id,
        title: moduleData.lesson.title,
        slug: moduleData.lesson.slug,
        summary: moduleData.lesson.summary,
        objectives: moduleData.objectives,
        content: moduleData.lesson.content,
        estimatedMinutes: 15,
        sortOrder: 1,
      },
      update: {
        title: moduleData.lesson.title,
        summary: moduleData.lesson.summary,
        objectives: moduleData.objectives,
        content: moduleData.lesson.content,
      },
    });

    console.log(`✓ Module ready: ${moduleData.title}`);
  }

  console.log("\nNOCTIS database seeding completed.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
