// Recorta el sujeto de una foto con Vision (el mismo "levantar sujeto" de Fotos), 100 % local.
// Uso: swift recortar-fondo.swift entrada salida.png [--mayor]   (--mayor: solo la instancia más grande, sin gotas sueltas)
import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
guard a.count >= 3 else { print("uso: entrada salida.png [--mayor]"); exit(1) }
let soloMayor = a.contains("--mayor")
let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1]), options: [.applyOrientationProperty: true])!
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let obs = req.results?.first else { print("sin sujeto"); exit(2) }
var instancias = obs.allInstances
if soloMayor {
  // la instancia con más píxeles en la máscara
  let mapa = obs.instanceMask
  CVPixelBufferLockBaseAddress(mapa, .readOnly)
  let w = CVPixelBufferGetWidth(mapa), h = CVPixelBufferGetHeight(mapa), fila = CVPixelBufferGetBytesPerRow(mapa)
  let p = CVPixelBufferGetBaseAddress(mapa)!.assumingMemoryBound(to: UInt8.self)
  var cuenta = [Int: Int]()
  for y in 0..<h { for x in 0..<w { let v = Int(p[y * fila + x]); if v > 0 { cuenta[v, default: 0] += 1 } } }
  CVPixelBufferUnlockBaseAddress(mapa, .readOnly)
  if let mayor = cuenta.max(by: { $0.value < $1.value })?.key { instancias = IndexSet(integer: mayor) }
}
let buf = try obs.generateMaskedImage(ofInstances: instancias, from: handler, croppedToInstancesExtent: false)
let out = CIImage(cvPixelBuffer: buf)
let ctx = CIContext()
let cg = ctx.createCGImage(out, from: out.extent)!
let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, cg, nil)
CGImageDestinationFinalize(dest)
print("ok", a[2], instancias.count, "instancia(s)")
