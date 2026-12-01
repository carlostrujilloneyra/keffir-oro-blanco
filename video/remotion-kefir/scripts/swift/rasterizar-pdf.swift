// Rasteriza la primera página de un PDF a PNG con fondo blanco. Uso: swift rasterizar-pdf.swift entrada.pdf salida.png dpi
import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
let doc = CGPDFDocument(URL(fileURLWithPath: a[1]) as CFURL)!
let pag = doc.page(at: 1)!
let caja = pag.getBoxRect(.cropBox)
let k = (Double(a[3]) ?? 900) / 72
let w = Int(caja.width * k), h = Int(caja.height * k)
let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
ctx.interpolationQuality = .high
ctx.scaleBy(x: k, y: k)
ctx.translateBy(x: -caja.minX, y: -caja.minY)
ctx.drawPDFPage(pag)
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
CGImageDestinationFinalize(dest)
print("ok", w, "x", h, "pt", caja.width, caja.height)
