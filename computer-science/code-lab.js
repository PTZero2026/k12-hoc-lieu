"use strict";

window.lessonEngines = Object.create(null);
const engineLoads = new Map();

function engineSource(language) {
  if (!engineLoads.has(language)) {
    engineLoads.set(
      language,
      new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "engines/" + language + ".js";
        script.onload = () => resolve(window.lessonEngines[language]);
        script.onerror = () =>
          reject(new Error("Chưa tải được trình chạy. Em hãy thử lại."));
        document.head.append(script);
      }).catch((error) => {
        engineLoads.delete(language);
        throw error;
      }),
    );
  }
  return engineLoads.get(language);
}

// Each run uses a new worker inside an opaque-origin frame. Student code cannot
// access profiles, the parent DOM or the network. The parent owns the deadline.
function frameMain() {
  addEventListener(
    "message",
    (event) => {
      if (event.source !== parent) return;
      const { library, handler, request } = event.data;
      const url = URL.createObjectURL(
        new Blob([library, "\n;", handler], { type: "text/javascript" }),
      );
      const worker = new Worker(url);
      worker.onmessage = (e) => {
        if (typeof e.data?.output === "string")
          parent.postMessage(
            {
              output: e.data.output.slice(0, 10000),
              csv:
                typeof e.data.csv === "string"
                  ? e.data.csv.slice(0, 16000)
                  : null,
            },
            "*",
          );
      };
      worker.onerror = (e) =>
        parent.postMessage({ output: "Lỗi khi chạy: " + e.message }, "*");
      worker.postMessage(request);
    },
    { once: true },
  );
}
async function handleProgram(event) {
  const { language, program, stdin } = event.data;
  let csv = event.data.csv;
  let output = "";
  function write(s) {
    if (output.length + s.length > 9000)
      throw Error("Kết quả quá dài. Hãy thử bộ dữ liệu nhỏ hơn.");
    output += s;
  }
  try {
    if (language === "python") {
      const lines = stdin.split("\n");
      Sk.configure({
        __future__: Sk.python3,
        output: write,
        execLimit: 2500,
        nonreadopen: typeof csv === "string",
        fileopen: (file) => {
          if (file.name === "sach.csv" && file.mode.v === "w") csv = "";
        },
        filewrite: (file, value) => {
          if (file.name !== "sach.csv" || typeof csv !== "string")
            throw Error("Hãy dùng tệp thực hành sach.csv.");
          const line = Sk.ffi.remapToJs(value);
          if (csv.length + line.length > 16000)
            throw Error("Tệp thực hành đã đạt giới hạn 16.000 ký tự.");
          csv += line;
        },
        inputfunTakesPrompt: true,
        inputfun: (prompt) => {
          write(prompt);
          if (!lines.length)
            throw Error(
              "Thiếu dòng đầu vào. Hãy điền thêm dữ liệu để chạy lại.",
            );
          const value = lines.shift();
          write(value + "\n");
          return value;
        },
        read: (name) => {
          if (name === "sach.csv" && typeof csv === "string") return csv;
          if (!Object.hasOwn(Sk.builtinFiles.files, name))
            throw Error("Không tìm thấy tệp " + name);
          return Sk.builtinFiles.files[name];
        },
      });
      await Sk.misceval.asyncToPromise(() =>
        Sk.importMainWithBody("<bai-lam>", false, program, true),
      );
    } else {
      const SQL = await initSqlJs(),
        db = new SQL.Database();
      try {
        db.run("PRAGMA foreign_keys = ON");
        for (const { columns, values } of db.exec(program)) {
          write(columns.join("  |  ") + "\n");
          for (const row of values)
            write(
              row.map((v) => (v === null ? "NULL" : v)).join("  |  ") + "\n",
            );
          write("\n");
        }
      } finally {
        db.close();
      }
    }
    postMessage({
      output: output.trimEnd() || "Đã chạy xong. Chương trình chưa in kết quả.",
      csv,
    });
  } catch (error) {
    postMessage({
      output: (output + "\n" + String(error)).trim().slice(0, 10000),
    });
  }
}
async function runIsolated(request) {
  const library = await engineSource(request.language);
  return new Promise((resolve, reject) => {
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.title = "Trình chạy bài thực hành";
    frame.setAttribute("sandbox", "allow-scripts");
    const policy =
      "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'";
    frame.srcdoc =
      '<meta http-equiv="Content-Security-Policy" content="' +
      policy +
      '"><script>(' +
      frameMain.toString() +
      ")();<\/script>";
    const finish = () => {
      clearTimeout(timer);
      window.removeEventListener("message", receive);
      frame.remove();
    };
    const receive = (e) => {
      if (
        e.source !== frame.contentWindow ||
        typeof e.data?.output !== "string"
      )
        return;
      finish();
      resolve(e.data);
    };
    const timer = setTimeout(() => {
      finish();
      reject(
        Error(
          "Đã dừng sau 6 giây. Em hãy kiểm tra vòng lặp hoặc giảm số dòng dữ liệu.",
        ),
      );
    }, 6000);
    window.addEventListener("message", receive);
    frame.onload = () =>
      frame.contentWindow.postMessage(
        {
          library,
          handler: "self.onmessage = " + handleProgram.toString() + ";",
          request,
        },
        "*",
      );
    document.body.append(frame);
  });
}
const sqlExample = [
  "CREATE TABLE Phong (ma TEXT PRIMARY KEY, ten TEXT, toa TEXT);",
  "CREATE TABLE Dat (",
  "  ma_phong TEXT NOT NULL REFERENCES Phong(ma),",
  "  ngay TEXT NOT NULL, khung TEXT NOT NULL,",
  "  UNIQUE (ma_phong, ngay, khung)",
  ");",
  "INSERT INTO Phong VALUES ('P01', 'Tin học', 'A'), ('P02', 'Tin học', 'B');",
  "INSERT INTO Dat VALUES ('P01', '2026-03-08', 'K1'),",
  "                       ('P02', '2026-03-08', 'K1'),",
  "                       ('P01', '2026-03-09', 'K1');",
  "",
  "SELECT * FROM Dat ORDER BY ngay, ma_phong;",
].join("\n");
const lookupExample = [
  'ds = [{"ma": "S01", "ten": "Gió"}, {"ma": "S02", "ten": "Mưa"}, {"ma": "S03", "ten": "Gió"}]',
  "",
  "def tra_sach(ds, ma):",
  "    for cuon in ds:",
  '        if cuon["ma"] == ma:',
  "            return cuon",
  "    return None",
  "",
  "# Hàm tra cứu trả kết quả. Phần gọi quyết định in gì.",
  'for ma in ["S01", "S99"]:',
  "    cuon = tra_sach(ds, ma)",
  '    print(ma, cuon["ten"] if cuon is not None else "Không tìm thấy")',
].join("\n");
// Keep the first run small. A comment gives one change to make after predicting the output.
function ticketExample(n) {
  if (n === 1) return 'print("Xin chào")';
  if (n === 2) return 'print("Quầy vé")\nprint("Vé", 2)';
  if (n === 3) return 'tuoi = input("Tuổi: ")\nprint(tuoi, type(tuoi))\n# Thử 07 ở ô dữ liệu bên dưới.';
  if (n === 4) return 'chu = input("Nhập số: ")\nprint(chu, "thành", int(chu))';
  if (n === 5) return 'chu = input("Tuổi: ")\nprint(chu + "1")\nprint(int(chu) + 1)\n# Thử 11. Hai dấu + có cùng tác dụng không?';
  if (n <= 7) return 'gia_goc = 40000\nprint("Vé chuẩn:", gia_goc, "đồng")\n# Đổi giá gốc thành 50000 rồi chạy lại.';
  if (n <= 9) return 'gia_goc = 40000\nnua_gia = gia_goc // 2\nprint("Nửa giá:", nua_gia)\nprint("Tổng:", gia_goc + nua_gia)\n# Thử thay vé chuẩn bằng vé nửa giá.';
  if (n === 10) return 'a = 40000\nb = 20000\nprint(a + b / 2)\nprint((a + b) / 2)\n# Dòng nào giảm nửa cho cả hai khoản?';
  if (n === 11) return 'for tuoi in [-1, 5, 6, 11, 12]:\n    print(tuoi, "hợp lệ:", tuoi >= 0)\n# Chia các tuổi hợp lệ thành ba nhóm vé.';
  if (n === 12) return 'tuoi = int(input("Tuổi: "))\nif tuoi < 12:\n    print("Dưới 12")\nelse:\n    print("Từ 12 trở lên")\n# Thử lần lượt 11, 12 và 13.';
  if (n === 13 || n === 14)
    return `for tuoi in [5, 6, 11, 12]:
    if tuoi < 6:
        gia = 0
    elif tuoi < 12:
        gia = 20000
    else:
        gia = 40000
    print(tuoi, gia)
# Đổi các tuổi trong danh sách và dự đoán lại.`;
  if (n === 15) return `# Bản cần sửa. Điều gì xảy ra khi tuổi bằng 6?
for tuoi in [-1, 5, 6, 7, 12]:
    if tuoi < 0:
        print(tuoi, "Tuổi sai")
    elif tuoi < 6:
        print(tuoi, 0)
    elif 6 < tuoi < 12:
        print(tuoi, 20000)
    elif tuoi >= 12:
        print(tuoi, 40000)`;
  if (n === 16) return 'gia_ve = [0, 20000, 40000]\nprint(gia_ve)\nprint("Tổng:", sum(gia_ve))\n# Thay vé đầu bằng một vé nửa giá.';
  if (n === 17) return 'for tuoi in [5, 6, 12]:\n    print("Xét tuổi", tuoi)\n# Đổi danh sách thành [12].';
  if (n === 18) return 'tong = 0\nfor gia in [0, 20000, 40000]:\n    tong += gia\n    print("Thêm", gia, "tổng là", tong)';
  if (n === 19) return '# Bản cần sửa. So với tổng tính tay.\nfor gia in [20000, 20000]:\n    tong = 0\n    tong += gia\nprint("Tổng:", tong)';
  if (n === 20) return 'khach = []\ntong = 0\nfor tuoi in khach:\n    print("Tính vé", tuoi)\n    tong += 40000\nprint("Tổng:", tong)\n# Mẫu chỉ xét vé nguyên giá. Thử [12].';
  if (n === 21) return 'chu = input("Tuổi: ")\nprint(int(chu))\n# Thay 10 bằng mười để xem dòng báo lỗi.';
  if (n === 22) return 'age_text = input("Tuổi: ")\nprint(repr(age_text), type(age_text))\nprint(int(age_text))\n# Thay 6 bằng 6a rồi so hai lần chạy.';
  if (n <= 25) return `# Bản cần sửa. Dự đoán trước khi đổi dấu so sánh.
for tuoi in [5, 6, 11, 12, 13]:
    if tuoi ${n === 25 ? "<=" : "<"} 6:
        gia = 0
    elif tuoi ${n === 25 ? "<" : "<="} 12:
        gia = 20000
    else:
        gia = 40000
    print(tuoi, gia)`;
  return 'khach = [5, 6, 12]\n# Thêm cách tính giá từng vé và cộng dồn.\nfor tuoi in khach:\n    print("Tuổi:", tuoi)';
}

const bookList = `ds = [
    {"ma": "S01", "ten": "Gió", "muon": ""},
    {"ma": "S02", "ten": "Mưa", "muon": "B07"},
    {"ma": "S03", "ten": "Gió", "muon": ""}
]`;

const readBookFile = 'with open("sach.csv", "r") as tep:\n    print(tep.read())';

function bookExample(n) {
  if (n <= 5) return lookupExample;
  if (n <= 7) return bookList + '\nfor cuon in ds:\n    print(cuon["ma"], cuon["ten"], cuon["muon"])';
  if (n === 8) return bookList + '\n# Thử thêm ds[0]["muon"] = "B05" trước vòng lặp.\nfor cuon in ds:\n    if not cuon["muon"]:\n        print(cuon["ma"], "rảnh")';
  if (n <= 10) return bookList + '\nfor cuon in ds:\n    if cuon["ten"] == "Gió":\n        print(cuon["ma"], cuon["ten"])\n# Thử thay điều kiện bằng so mã với "S03".';
  if (n === 11 || n > 25) return readBookFile;
  if (n === 12 || n === 15) return `# Mẫu đơn giản cho tên không có dấu phẩy.
# Thử dòng S04,Gió và so với S04,Gió,
with open("sach.csv", "r") as tep:
    hang = tep.read().splitlines()
for dong in hang[1:]:
    cot = dong.split(",")
    if len(cot) == 3:
        print("Mã", cot[0], "tên", cot[1], "người mượn", repr(cot[2]))
    else:
        print("Cần kiểm tra:", dong)`;
  if (n === 13) return `nguoi_muon = ""
for ban in ["B08", "B09"]:
    if nguoi_muon:
        print(ban, "S01 đã có người mượn")
    else:
        nguoi_muon = ban
        print(ban, "đã mượn S01")
print("Đang giữ S01:", nguoi_muon)`;
  if (n === 14) return `# Chỉ cập nhật hàng S03 đang rảnh trong tệp mẫu.
with open("sach.csv", "r") as tep:
    hang = tep.read().splitlines()
if "S03,Gió," in hang:
    hang[hang.index("S03,Gió,")] = "S03,Gió,B07"
    with open("sach.csv", "w") as tep:
        tep.write("\\n".join(hang) + "\\n")
${readBookFile}`;
  if (n <= 18) return bookList + `
tim = "S03"
dem = 0
for cuon in ds:
    dem += 1
    print("Xét", cuon["ma"])
    if cuon["ma"] == tim:
        print("Thấy", cuon["ten"])
        break
print("Số lần so:", dem)
# Thử S01 rồi S99.`;
  if (n === 19) return bookList + '\nds[2]["ten"] = "Gió mùa"\nfor cuon in ds:\n    if "GIÓ".lower() in cuon["ten"].lower():\n        print(cuon["ma"], cuon["ten"])';
  if (n === 20) return bookList + '\nds[0]["muon"] = "B01"\nds[2]["muon"] = "B02"\nfor cuon in ds:\n    if cuon["ma"] == "S03":\n        cuon["muon"] = ""\n    print(cuon["ma"], cuon["muon"] or "rảnh")';
  if (n === 24) return `# Bản quên lưu. So phần sửa trong bộ nhớ với tệp đọc lại.
with open("sach.csv", "r") as tep:
    so = tep.read()
print("Bộ nhớ:", so.replace("S01,Gió,", "S01,Gió,B07"))
print("Đọc lại tệp:")
${readBookFile}`;
  return `nguoi_muon = "B07"
so_lan_tra = 0
for lan in [1, 2]:
    if nguoi_muon:
        nguoi_muon = ""
        so_lan_tra += 1
        print(lan, "Đã trả")
    else:
        print(lan, "Sách đã rảnh")
print("Số lượt trả thật:", so_lan_tra)
# Thêm dòng kiểm tra số lượt trả và người mượn.`;
}

function bookingExample(n) {
  if (n === 13) return sqlExample + `
-- So số hàng ở cả lịch với số hàng trong một ngày.
SELECT * FROM Dat WHERE ngay = '2026-03-08';`;
  if (n === 14 || n === 32) return sqlExample + `
-- Hai phòng cùng tên. Hãy đối chiếu mã và tòa.
SELECT Dat.ma_phong, Phong.ten, Phong.toa, Dat.ngay, Dat.khung
FROM Dat JOIN Phong ON Dat.ma_phong = Phong.ma
ORDER BY Dat.ngay, Dat.ma_phong;`;
  if (n === 17) return sqlExample + `
-- Thử thay K2 bằng K1 ở lượt đặt mới.
BEGIN;
INSERT INTO Dat VALUES ('P01', '2026-03-08', 'K2');
COMMIT;
SELECT * FROM Dat WHERE ma_phong = 'P01';`;
  if (n === 19) return sqlExample + `
DELETE FROM Dat
WHERE ma_phong = 'P01' AND ngay = '2026-03-08' AND khung = 'K1';
-- Đọc lại lịch rồi thử đặt lại khung vừa hủy.
SELECT * FROM Dat ORDER BY ngay, ma_phong;`;
  if (n >= 15 && n <= 20) return sqlExample + `
-- Đếm số lượt ở một phòng, một ngày và một khung.
SELECT COUNT(*) AS so_luot FROM Dat
WHERE ma_phong = 'P01' AND ngay = '2026-03-08' AND khung = 'K1';`;
  return sqlExample;
}

function initialProgram(g, n) {
  if (n === 35) return "";
  if (g === 6) return ticketExample(n);
  if (g === 7) return bookExample(n);
  return bookingExample(n);
}

function codeLabLanguage(g, n) {
  if (g === 6 || g === 7) return "python";
  if (g === 10 && ((n >= 11 && n <= 20) || n > 25)) return "sql";
  return null;
}
function mountCodeLab(host, language, g, n, saved, onEdit) {
  const label = language === "sql" ? "SQL" : "Python";
  const samples = { 3: "07", 4: "07", 5: "11", 21: "10", 22: "6" };
  // Saved programs and data always take precedence over a new lesson's example.
  let model = {
    program: initialProgram(g, n),
    stdin: g === 6 && n !== 35 ? samples[n] ?? "12" : "",
    csv: g === 7 ? "ma,ten,nguoi_muon\nS01,Gió,\nS02,Mưa,B07\nS03,Gió,\n" : null,
    output: "",
    ...saved,
  };
  host.innerHTML =
    '<label class="field">Mã ' +
    label +
    '<textarea class="code" spellcheck="false" maxlength="20000" rows="7"></textarea></label>' +
    (language === "python"
      ? '<label class="field">Dữ liệu cho input() · mỗi giá trị một dòng<textarea class="stdin" rows="2" maxlength="4000"></textarea></label>'
      : "") +
    (g === 7
      ? '<label class="field">Tệp thực hành sach.csv<textarea class="csv-file" rows="3" maxlength="16000" spellcheck="false"></textarea></label><p class="small">Dùng open("sach.csv", "r"), "w" hoặc "a" để đọc, ghi hoặc thêm dòng. Nội dung tệp được giữ sau lượt chạy thành công.</p>'
      : "") +
    '<p class="small">Mỗi lượt chạy bắt đầu với ' +
    (language === "sql"
      ? "cơ sở dữ liệu SQLite trống. Trong trang này, em chỉ thử được một kết nối mỗi lần."
      : "bộ nhớ mới. Skulpt hỗ trợ các lệnh Python cơ bản.") +
    "</p>" +
    (n !== 35 ? '<p class="small">Dự đoán kết quả, bấm Chạy rồi thay một dữ kiện để so. Mã và dữ liệu em sửa sẽ tự lưu.</p>' : "") +
    '<div class="actions"><button class="primary run-code">Chạy ' +
    label +
    ' ▷</button></div><pre class="console" role="status" aria-live="polite"></pre>';
  const code = host.querySelector(".code"),
    input = host.querySelector(".stdin"),
    output = host.querySelector(".console"),
    run = host.querySelector(".run-code");
  const file = host.querySelector(".csv-file");
  host.querySelectorAll("textarea").forEach(field => K12PhotoInput.attach(field));
  code.value = model.program;
  if (input) input.value = model.stdin;
  if (file) file.value = model.csv;
  output.textContent = model.output;
  function edit() {
    model = {
      program: code.value,
      stdin: input?.value || "",
      csv: file?.value ?? null,
      output: "",
    };
    output.textContent = "";
    onEdit(model);
  }
  code.oninput = edit;
  if (input) input.oninput = edit;
  if (file) file.oninput = edit;
  run.onclick = async () => {
    const snapshot = { ...model };
    run.disabled = true;
    output.textContent = "Đang chạy…";
    let result;
    try {
      result = await runIsolated({ language, ...snapshot });
    } catch (error) {
      result = { output: error.message };
    }
    run.disabled = false;
    if (
      !host.isConnected ||
      snapshot.program !== model.program ||
      snapshot.stdin !== model.stdin ||
      snapshot.csv !== model.csv
    )
      return;
    model = { ...model, csv: result.csv ?? model.csv, output: result.output };
    if (file) file.value = model.csv;
    output.textContent = model.output;
    onEdit(model);
  };
}
