const app = document.querySelector("#app");

const iconPaths = {
  dashboard:
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  people:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  edit:
    '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash:
    '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  shield:
    '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  clinic:
    '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4"/><path d="M12 7v4m-2-2h4"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
};

const initialPatients = [
  {
    id: 1,
    name: "Alya Putri",
    nik: "0000000000000001",
    gender: "Perempuan",
    clinic: "Umum",
    visit: todayLabel(),
    rawVisit: localDateInput(),
    phone: "—",
    birth: "",
    complaint: "",
  },
  {
    id: 2,
    name: "Rafi Pratama",
    nik: "0000000000000002",
    gender: "Laki-laki",
    clinic: "Gigi",
    visit: todayLabel(),
    rawVisit: localDateInput(),
    phone: "—",
    birth: "",
    complaint: "",
  },
  {
    id: 3,
    name: "Nadia Safitri",
    nik: "0000000000000003",
    gender: "Perempuan",
    clinic: "Anak",
    visit: formatVisit(localDateInput(-1)),
    rawVisit: localDateInput(-1),
    phone: "—",
    birth: "",
    complaint: "",
  },
  {
    id: 4,
    name: "Dimas Saputra",
    nik: "0000000000000004",
    gender: "Laki-laki",
    clinic: "Umum",
    visit: formatVisit(localDateInput(-1)),
    rawVisit: localDateInput(-1),
    phone: "—",
    birth: "",
    complaint: "",
  },
];

let patients = [...initialPatients];
let nextPatientId = 5;
let editingPatientId = null;
let toastTimeout;

function icon(name, className = "icon") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  svg.innerHTML = iconPaths[name];
  return svg;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function linkWithIcon(href, iconName, label, active = false) {
  const link = element("a", `nav-link${active ? " active" : ""}`);
  link.href = href;
  link.append(icon(iconName), element("span", "", label));
  return link;
}

function createBrand(compact = false) {
  const brand = element(compact ? "div" : "a", compact ? "mobile-brand" : "brand");
  if (!compact) brand.href = "#beranda";
  const mark = element("span", "brand-mark");
  mark.append(icon("clinic"));
  brand.append(mark);

  if (compact) {
    brand.append(element("span", "", "Nirwana B"));
  } else {
    const text = element("span", "");
    text.append(element("span", "brand-name", "Nirwana B"), element("span", "brand-caption", "Klinik Sehat"));
    brand.append(text);
  }
  return brand;
}

function createSidebar() {
  const sidebar = element("aside", "sidebar");
  sidebar.append(createBrand());

  const label = element("div", "nav-label", "Menu utama");
  const nav = element("nav", "nav-list");
  nav.setAttribute("aria-label", "Menu utama");
  nav.append(
    linkWithIcon("#beranda", "dashboard", "Dashboard", true),
    linkWithIcon("#pasien", "people", "Data Pasien"),
    linkWithIcon("#form-pasien", "plus", "Tambah Pasien"),
  );
  sidebar.append(label, nav);

  const bottom = element("div", "sidebar-bottom");
  const help = element("div", "help-card");
  help.append(
    element("strong", "", "Ruang untuk peduli"),
    element("p", "", "Kelola data kunjungan dengan lebih rapi dan penuh perhatian."),
  );
  const profile = element("div", "profile");
  profile.append(
    element("span", "avatar", "NB"),
    (() => {
      const copy = element("span", "");
      copy.append(element("span", "profile-name", "Nirwana B"), element("span", "profile-role", "Administrator"));
      return copy;
    })(),
  );
  bottom.append(help, profile);
  sidebar.append(bottom);
  return sidebar;
}

function createTopbar() {
  const topbar = element("header", "topbar");
  topbar.append(createBrand(true), element("div", "breadcrumb", "Halaman utama  /  "));
  topbar.querySelector(".breadcrumb").append(element("strong", "", "Dashboard"));
  const actions = element("div", "topbar-actions");
  const date = element("div", "date-chip");
  date.append(icon("calendar"));
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  date.append(element("span", "", formattedDate));
  actions.append(date);
  topbar.append(actions);
  return topbar;
}

function createWelcome() {
  const welcome = element("section", "welcome");
  welcome.id = "beranda";
  const copy = element("div", "welcome-copy");
  const eyebrow = element("div", "eyebrow");
  eyebrow.append(element("span", "eyebrow-dot"), element("span", "", "KLINIK SEHAT & BERSAHABAT"));
  copy.append(
    eyebrow,
    element("h1", "", "Selamat datang, Nirwana B"),
    element("p", "", "Semoga harimu menyenangkan. Mari berikan pelayanan terbaik untuk setiap pasien hari ini."),
  );
  const art = element("div", "welcome-art");
  art.append(icon("heart"));
  welcome.append(copy, art);
  return welcome;
}

function statCard(iconName, label, value, colorClass = "") {
  const card = element("article", "stat-card");
  const symbol = element("span", `stat-icon ${colorClass}`.trim());
  symbol.append(icon(iconName));
  const copy = element("div", "");
  copy.append(element("span", "stat-label", label), element("strong", "stat-value", value));
  card.append(symbol, copy);
  return card;
}

function createStats() {
  const grid = element("section", "stats-grid");
  grid.setAttribute("aria-label", "Ringkasan klinik");
  grid.append(
    statCard("people", "Total pasien terdaftar", String(patients.length)),
    statCard("calendar", "Kunjungan hari ini", String(patients.filter((patient) => patient.visit === todayLabel()).length), "mauve"),
    statCard("heart", "Poli tersedia", "3", "peach"),
  );
  return grid;
}

function field(labelText, name, type, placeholder, required = false, full = false) {
  const wrapper = element("div", `field${full ? " full" : ""}`);
  const label = element("label", "", labelText);
  label.htmlFor = name;
  if (required) label.append(element("span", "required", " *"));
  const control = document.createElement(type === "textarea" ? "textarea" : "input");
  control.className = "control";
  control.id = name;
  control.name = name;
  if (type !== "textarea" && type !== "select") control.type = type;
  if (placeholder) control.placeholder = placeholder;
  if (required) control.required = true;
  if (name === "nik") {
    control.inputMode = "numeric";
    control.maxLength = 16;
    control.pattern = "\\d{16}";
    control.title = "NIK harus terdiri dari 16 angka.";
    control.autocomplete = "off";
  }
  if (type === "select") {
    control.append(new Option("Pilih " + labelText.toLowerCase(), ""));
    const choices =
      name === "gender"
        ? ["Perempuan", "Laki-laki"]
        : ["Umum", "Gigi", "Anak"];
    for (const choice of choices) control.append(new Option(choice, choice));
  }
  wrapper.append(label, control);
  return wrapper;
}

function createPatientForm() {
  const panel = element("section", "panel");
  panel.id = "form-pasien";
  const heading = element("div", "panel-heading");
  const title = element("div", "");
  title.append(
    element("h2", "panel-title", "Formulir Pasien"),
    element("p", "panel-subtitle", "Lengkapi informasi kunjungan pasien."),
  );
  heading.append(title);

  const form = element("form", "");
  form.id = "patient-form";
  form.noValidate = false;
  const grid = element("div", "form-grid");
  grid.append(
    field("Nama lengkap", "name", "text", "Nama pasien", true),
    field("NIK", "nik", "text", "16 digit NIK", true),
    field("Tanggal lahir", "birth", "date", ""),
    field("Jenis kelamin", "gender", "select", "", true),
    field("Nomor telepon", "phone", "tel", "08xxxxxxxxxx"),
    field("Poli tujuan", "clinic", "select", "", true),
    field("Keluhan", "complaint", "textarea", "Ceritakan keluhan pasien...", false, true),
    field("Tanggal kunjungan", "visitDate", "date", "", true, true),
  );

  const actions = element("div", "form-actions");
  const submit = element("button", "button button-primary");
  submit.type = "submit";
  submit.id = "submit-button";
  submit.append(icon("plus"), element("span", "", "Simpan Pasien"));
  const reset = element("button", "button button-secondary", "Bersihkan");
  reset.type = "reset";
  actions.append(submit, reset);
  const note = element("p", "privacy-note");
  note.append(icon("shield"), element("span", "", "Prototipe demonstrasi. Data hanya tersimpan sementara di halaman ini; jangan masukkan data pasien sungguhan."));
  form.append(grid, actions, note);
  panel.append(heading, form);
  return panel;
}

function createPatientList() {
  const panel = element("section", "panel list-panel");
  panel.id = "pasien";
  const heading = element("div", "panel-heading");
  const title = element("div", "");
  const titleLine = element("div", "");
  titleLine.style.display = "flex";
  titleLine.style.alignItems = "center";
  titleLine.style.gap = "9px";
  titleLine.append(element("h2", "panel-title", "Pasien Terbaru"), element("span", "list-count", "0"));
  title.append(titleLine, element("p", "panel-subtitle", "Daftar pasien dan kunjungan terakhir."));
  const search = element("label", "search-wrap");
  search.setAttribute("aria-label", "Cari nama pasien");
  search.append(icon("search"));
  const input = element("input", "search-input");
  input.type = "search";
  input.id = "patient-search";
  input.placeholder = "Cari pasien...";
  input.autocomplete = "off";
  search.append(input);
  heading.append(title, search);

  const scroll = element("div", "table-scroll");
  const table = element("table", "patient-table");
  table.setAttribute("aria-label", "Daftar pasien");
  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  for (const headingText of ["Nama pasien", "Poli", "Kunjungan", ""]) {
    const th = element("th", "", headingText);
    th.scope = "col";
    headRow.append(th);
  }
  head.append(headRow);
  const body = document.createElement("tbody");
  body.id = "patient-rows";
  table.append(head, body);
  scroll.append(table);
  panel.append(heading, scroll);
  return panel;
}

function createMobileNav() {
  const nav = element("nav", "mobile-nav");
  nav.setAttribute("aria-label", "Navigasi cepat");
  nav.append(
    linkWithIcon("#beranda", "dashboard", "Beranda", true),
    linkWithIcon("#pasien", "people", "Pasien"),
    linkWithIcon("#form-pasien", "plus", "Tambah"),
  );
  return nav;
}

function todayLabel() {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

function localDateInput(dayOffset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatVisit(dateValue) {
  if (!dateValue) return todayLabel();
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${dateValue}T00:00:00`));
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function renderPatients(searchTerm = "") {
  const rows = document.querySelector("#patient-rows");
  const count = document.querySelector(".list-count");
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase("id");
  const filtered = patients.filter((patient) => patient.name.toLocaleLowerCase("id").includes(normalizedSearch));
  rows.replaceChildren();
  count.textContent = String(filtered.length);

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = element("td", "empty-state", patients.length === 0 ? "Belum ada data pasien." : "Pasien tidak ditemukan.");
    cell.colSpan = 4;
    row.append(cell);
    rows.append(row);
    return;
  }

  for (const [index, patient] of filtered.entries()) {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const person = element("div", "patient-name-cell");
    const avatar = element("span", `patient-avatar alt-${index % 4}`, initials(patient.name));
    avatar.setAttribute("aria-hidden", "true");
    person.append(avatar, element("span", "", patient.name));
    nameCell.append(person);

    const clinicCell = document.createElement("td");
    clinicCell.append(element("span", "badge", patient.clinic));
    const visitCell = element("td", "", patient.visit);
    const actionCell = document.createElement("td");
    const actions = element("div", "row-actions");
    const edit = element("button", "icon-button");
    edit.type = "button";
    edit.setAttribute("aria-label", `Ubah data ${patient.name}`);
    edit.title = "Ubah data";
    edit.append(icon("edit"));
    edit.addEventListener("click", () => editPatient(patient.id));
    const remove = element("button", "icon-button delete");
    remove.type = "button";
    remove.setAttribute("aria-label", `Hapus data ${patient.name}`);
    remove.title = "Hapus data";
    remove.append(icon("trash"));
    remove.addEventListener("click", () => deletePatient(patient.id));
    actions.append(edit, remove);
    actionCell.append(actions);

    row.append(nameCell, clinicCell, visitCell, actionCell);
    rows.append(row);
  }
}

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = element("div", "toast");
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.append(icon("check"), element("span", "", message));
  document.body.append(toast);
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.remove(), 2800);
}

function clearEditingState() {
  editingPatientId = null;
  document.querySelector("#patient-form").reset();
  document.querySelector("#visitDate").value = localDateInput();
  const button = document.querySelector("#submit-button");
  button.replaceChildren(icon("plus"), element("span", "", "Simpan Pasien"));
}

function editPatient(id) {
  const patient = patients.find((entry) => entry.id === id);
  if (!patient) return;
  editingPatientId = id;
  const form = document.querySelector("#patient-form");
  form.elements.name.value = patient.name;
  form.elements.nik.value = patient.nik.replaceAll("•", "").replaceAll(" ", "");
  form.elements.birth.value = patient.birth;
  form.elements.gender.value = patient.gender;
  form.elements.phone.value = patient.phone === "—" ? "" : patient.phone;
  form.elements.clinic.value = patient.clinic;
  form.elements.complaint.value = patient.complaint;
  form.elements.visitDate.value = patient.rawVisit || localDateInput();
  const button = document.querySelector("#submit-button");
  button.replaceChildren(icon("edit"), element("span", "", "Perbarui Pasien"));
  form.scrollIntoView({ behavior: "smooth", block: "start" });
  form.elements.name.focus({ preventScroll: true });
}

function deletePatient(id) {
  const patient = patients.find((entry) => entry.id === id);
  if (!patient || !window.confirm(`Hapus data ${patient.name} dari daftar?`)) return;
  patients = patients.filter((entry) => entry.id !== id);
  renderPatients(document.querySelector("#patient-search").value);
  refreshStats();
  showToast("Data pasien berhasil dihapus.");
}

function refreshStats() {
  const cards = document.querySelectorAll(".stat-value");
  cards[0].textContent = String(patients.length);
  cards[1].textContent = String(patients.filter((patient) => patient.visit === todayLabel()).length);
}

function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const patientData = {
    name: data.get("name").trim(),
    nik: data.get("nik").trim(),
    birth: data.get("birth"),
    gender: data.get("gender"),
    phone: data.get("phone").trim() || "—",
    clinic: data.get("clinic"),
    complaint: data.get("complaint").trim(),
    rawVisit: data.get("visitDate"),
    visit: formatVisit(data.get("visitDate")),
  };

  form.elements.nik.setCustomValidity("");
  if (!/^\d{16}$/.test(patientData.nik)) {
    form.elements.nik.setCustomValidity("NIK harus terdiri dari 16 angka.");
    form.elements.nik.reportValidity();
    return;
  }

  if (editingPatientId !== null) {
    patients = patients.map((patient) =>
      patient.id === editingPatientId ? { ...patient, ...patientData } : patient,
    );
    showToast("Data pasien berhasil diperbarui.");
  } else {
    patients.unshift({ id: nextPatientId++, ...patientData });
    showToast("Pasien baru berhasil ditambahkan.");
  }

  clearEditingState();
  renderPatients(document.querySelector("#patient-search").value);
  refreshStats();
}

function mountApp() {
  const shell = element("div", "app-shell");
  const main = element("main", "main");
  const content = element("div", "content-grid");
  content.append(createPatientForm(), createPatientList());
  main.append(createTopbar(), createWelcome(), createStats(), content);
  shell.append(createSidebar(), main, createMobileNav());
  app.replaceChildren(shell);

  document.querySelector("#patient-form").addEventListener("submit", handleSubmit);
  document.querySelector("#patient-form").addEventListener("reset", () => {
    setTimeout(() => {
      editingPatientId = null;
      document.querySelector("#submit-button").replaceChildren(icon("plus"), element("span", "", "Simpan Pasien"));
    });
  });
  document.querySelector("#visitDate").value = localDateInput();
  document.querySelector("#patient-form").elements.nik.addEventListener("input", (event) => {
    event.currentTarget.setCustomValidity("");
  });
  document.querySelector("#patient-search").addEventListener("input", (event) => renderPatients(event.target.value));
  renderPatients();
}

mountApp();
