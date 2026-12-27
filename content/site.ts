/*
  ============================================================
  YOUR CONTENT
  ============================================================
  Everything the website shows comes from this file.
  Change the text between the quotes, save, and the page refreshes by itself
  while `npm run dev` is running.

  Dates:   write "2023" or "2023-03" (year-month). Use null for "still going".
  Images:  put the file in the public/images folder and write its path,
           e.g. image: "images/stone-room-01.jpg"
           Leave image: "" to show a grey placeholder box.
  Every [text in brackets] is a placeholder waiting for your words.
  ============================================================
*/

import type { Site } from "@/lib/types";

export const site: Site = {
  artistName: "Marjan Hatami",
  intro: "[A short line about what your work explores — material, space, memory, the body…]",
  disciplines: "Sculpture, installation and mixed media",

  about: "[Two or three sentences: who you are, where you work, the materials and questions you keep returning to.]",
  city: "[City]",
  cvLink: "",            // e.g. "images/cv.pdf" (file in public/images) — leave empty to hide
  instagram: "",         // e.g. "https://instagram.com/yourname" — leave empty to hide
  replyTime: "[X days]", // shown in the Ask for help section

  timelineStart: 2019,   // first year on the home page timeline

  /* ---------------- PROJECTS ----------------
     The first project marked featured: true is shown large on the home page.
     Each project has chapters (sub-projects). Each chapter is a sketchbook
     made of pages. Page types:
       { type: "cover" }                                   title page of the sketchbook
       { type: "text", text: "..." }                       a page of writing
       { type: "work", image, label, number, title, year, materials }
       { type: "notes", image, label, text }               sketch or process photo + a note
  */
  projects: [
    {
      id: "project-one",
      featured: true,
      title: "[Project title]",
      summary: "[The question or idea that holds this whole project together — what you keep coming back to, and why it has unfolded over several years.]",
      materials: "[Main materials]",
      cover: { image: "", label: "Installation view — wide shot, person in frame for scale" },
      chapters: [
        {
          title: "[Sub-project title]",
          start: "2023-03", end: "2024-01",
          pages: [
            { type: "cover" },
            { type: "text", text: "[Where the project began: the first question, material or place, and what you were testing.]" },
            { type: "work", image: "", label: "Installation view", number: "I.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" },
            { type: "notes", image: "", label: "First sketch", text: "[A note from the studio — what you noticed, what surprised you.]" },
            { type: "work", image: "", label: "Sculpture", number: "I.2", title: "[Work title]", year: "[Year]", materials: "[Materials]" },
            { type: "work", image: "", label: "Material study", number: "I.3", title: "[Work title]", year: "[Year]", materials: "[Materials]" }
          ]
        },
        {
          title: "[Sub-project title]",
          start: "2023-11", end: "2025-02",
          pages: [
            { type: "cover" },
            { type: "text", text: "[How this phase grew out of the first one — what changed, what you carried forward, what you let go of.]" },
            { type: "work", image: "", label: "Main work of this chapter", number: "II.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" },
            { type: "notes", image: "", label: "Detail", text: "[Why this material, this scale, this space.]" }
          ]
        },
        {
          title: "[Sub-project title]",
          start: "2024-10", end: null,
          pages: [
            { type: "cover" },
            { type: "text", text: "[What you are working on right now, and where you think it is heading. It is fine for this to be unfinished.]" },
            { type: "work", image: "", label: "Work in progress", number: "III.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" },
            { type: "notes", image: "", label: "Process photo", text: "[Today's note — still open.]" }
          ]
        }
      ]
    },
    {
      id: "project-two",
      title: "[Project title]",
      summary: "[What this project is about.]",
      materials: "[Main materials]",
      cover: { image: "", label: "Project image" },
      chapters: [
        { title: "[Sub-project title]", start: "2021-02", end: "2022-06",
          pages: [ { type: "cover" }, { type: "text", text: "[About this chapter.]" },
                   { type: "work", image: "", label: "Work", number: "I.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" } ] },
        { title: "[Sub-project title]", start: "2022-04", end: null,
          pages: [ { type: "cover" }, { type: "text", text: "[About this chapter.]" },
                   { type: "work", image: "", label: "Work", number: "II.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" } ] }
      ]
    },
    {
      id: "project-three",
      title: "[Project title]",
      summary: "[What this project is about.]",
      materials: "[Main materials]",
      cover: { image: "", label: "Project image" },
      chapters: [
        { title: "[Sub-project title]", start: "2020-01", end: "2020-10",
          pages: [ { type: "cover" }, { type: "text", text: "[About this chapter.]" },
                   { type: "work", image: "", label: "Work", number: "I.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" } ] },
        { title: "[Sub-project title]", start: "2020-09", end: "2021-08",
          pages: [ { type: "cover" }, { type: "text", text: "[About this chapter.]" },
                   { type: "work", image: "", label: "Work", number: "II.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" } ] }
      ]
    },
    {
      id: "project-four",
      title: "[Project title]",
      summary: "[What this project is about.]",
      materials: "[Main materials]",
      cover: { image: "", label: "Project image" },
      chapters: [
        { title: "[Sub-project title]", start: "2019-03", end: "2019-12",
          pages: [ { type: "cover" }, { type: "text", text: "[About this chapter.]" },
                   { type: "work", image: "", label: "Work", number: "I.1", title: "[Work title]", year: "[Year]", materials: "[Materials]" } ] }
      ]
    }
  ],

  /* ---------------- SELF STUDIES (free courses) ----------------
     status: "available" or "soon"
     link:   where "Start the course" goes (a video playlist, a PDF in /images, another page…)
  */
  courses: [
    {
      title: "[Course title]",
      summary: "[One line on what it covers — e.g. a material or technique you know well]",
      level: "Beginner", format: "Video",
      status: "available", link: "#",
      image: "", outcome: "[What people will be able to do by the end, and who this is for.]",
      needs: "[Materials / tools]",
      lessons: [
        { title: "[Lesson title]", type: "Video" },
        { title: "[Lesson title]", type: "Video" },
        { title: "[Lesson title]", type: "Reading" },
        { title: "[Lesson title]", type: "Exercise" }
      ]
    },
    {
      title: "[Course title]",
      summary: "[e.g. how you plan and install a work in a space]",
      level: "Intermediate", format: "Video and PDF",
      status: "available", link: "#",
      image: "", outcome: "[What people will be able to do by the end.]",
      needs: "[Materials / tools]",
      lessons: [
        { title: "[Lesson title]", type: "Video" },
        { title: "[Lesson title]", type: "PDF" },
        { title: "[Lesson title]", type: "Exercise" }
      ]
    },
    {
      title: "[Course title]",
      summary: "[e.g. keeping a sketchbook and following an idea over years]",
      level: "All levels", format: "Text",
      status: "soon", expected: "[Month, year]",
      image: "", outcome: "[What people will be able to do by the end.]",
      needs: "[Materials / tools]",
      lessons: [
        { title: "[Lesson title]", type: "Reading" },
        { title: "[Lesson title]", type: "Exercise" }
      ]
    }
  ]
};
