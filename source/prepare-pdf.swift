// Makes a website copy of a paper: keeps only the pages asked for, drops the file's hidden author details,
// and stops if a phone number or email address is still in the text. The original file is never changed.
import PDFKit
let a = CommandLine.arguments
guard a.count == 6, let src = PDFDocument(url: URL(fileURLWithPath: a[1])), let last = Int(a[3]) else { print("Use add-paper.sh"); exit(1) }
let out = PDFDocument()
for i in 0..<min(last, src.pageCount) { if let p = src.page(at: i)?.copy() as? PDFPage { for n in p.annotations where n.type != "Link" { p.removeAnnotation(n) }; out.insert(p, at: out.pageCount) } }
var bad = [String]()
let rx = try! NSRegularExpression(pattern: "[\\w.+-]+@[\\w-]+\\.[\\w.]+|(?:\\+63|\\b0)9\\d{2}[ -]?\\d{3}[ -]?\\d{4}")
for i in 0..<out.pageCount { let t = out.page(at: i)?.string ?? ""; if let m = rx.firstMatch(in: t, range: NSRange(t.startIndex..., in: t)) { bad.append("page \(i + 1): \((t as NSString).substring(with: m.range))") } }
if !bad.isEmpty { print("Stopped. Contact details found on:"); bad.forEach { print("  " + $0) }; print("Use a smaller last page number, or remove them from the paper first."); exit(1) }
out.documentAttributes = [PDFDocumentAttribute.titleAttribute: a[4], PDFDocumentAttribute.authorAttribute: a[5]]
guard out.write(to: URL(fileURLWithPath: a[2])) else { print("Couldn't save the copy"); exit(1) }
print("Saved \(out.pageCount) of \(src.pageCount) pages")
