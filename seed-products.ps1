# seed-products.ps1
# Seeds sample products with images into the Spring Boot backend
# Prerequisites: Start the backend first with: cd SpringEcommerce && .\mvnw spring-boot:run
# Then run: .\seed-products.ps1

$BASE_URL = "http://localhost:8080/api/product"

$products = @(
  @{name="Sony WH-1000XM5 Headphones";description="Industry-leading noise canceling with exceptional sound quality and 30-hour battery life.";brand="Sony";price=24999;category="Electronics";stockQuantity=50;productAvaiilabel=$true;releaseDate="15-01-2024";imageUrl="https://picsum.photos/seed/headphones-sony/400/400"},
  @{name="iPhone 15 Pro";description="A17 Pro chip, titanium design, and the most advanced camera system in a smartphone.";brand="Apple";price=134900;category="Electronics";stockQuantity=30;productAvaiilabel=$true;releaseDate="22-09-2023";imageUrl="https://picsum.photos/seed/iphone15-pro/400/400"},
  @{name="Samsung 65 QLED TV";description="4K QLED display with Quantum HDR, Neo Slim design and smart AI upscaling technology.";brand="Samsung";price=89999;category="Electronics";stockQuantity=15;productAvaiilabel=$true;releaseDate="01-03-2024";imageUrl="https://picsum.photos/seed/samsung-tv-qled/400/400"},
  @{name="Nike Air Max 270";description="Foam midsole with large heel Air unit delivers incredible all-day comfort and style.";brand="Nike";price=9999;category="Clothing";stockQuantity=100;productAvaiilabel=$true;releaseDate="01-06-2023";imageUrl="https://picsum.photos/seed/nike-airmax-shoe/400/400"},
  @{name="Levi 501 Original Jeans";description="The original blue jean. Classic straight leg with button fly and iconic Levi logo.";brand="Levis";price=3499;category="Clothing";stockQuantity=200;productAvaiilabel=$true;releaseDate="10-01-2024";imageUrl="https://picsum.photos/seed/levis-jeans-denim/400/400"},
  @{name="Clean Code by Robert Martin";description="A handbook of agile software craftsmanship. Every developer must read this classic.";brand="Pearson";price=799;category="Books";stockQuantity=75;productAvaiilabel=$true;releaseDate="01-08-2008";imageUrl="https://picsum.photos/seed/programming-book-code/400/400"},
  @{name="Atomic Habits";description="An easy and proven way to build good habits and break bad ones by James Clear.";brand="Penguin";price=499;category="Books";stockQuantity=150;productAvaiilabel=$true;releaseDate="16-10-2018";imageUrl="https://picsum.photos/seed/atomic-habits-book/400/400"},
  @{name="Dyson V15 Detect Vacuum";description="Laser detects hidden dust, intelligent suction adapts automatically. Up to 60 min runtime.";brand="Dyson";price=52900;category="Home & Garden";stockQuantity=20;productAvaiilabel=$true;releaseDate="28-02-2024";imageUrl="https://picsum.photos/seed/dyson-vacuum-cleaner/400/400"},
  @{name="Instant Pot Duo 7-in-1";description="Pressure cooker, slow cooker, rice cooker, steamer and warmer all in one device.";brand="Instant Pot";price=7999;category="Home & Garden";stockQuantity=40;productAvaiilabel=$true;releaseDate="15-07-2023";imageUrl="https://picsum.photos/seed/instant-pot-cooker/400/400"},
  @{name="Yoga Mat Premium 6mm";description="Non-slip natural rubber yoga mat with alignment lines. Eco-friendly and sweat-resistant.";brand="Liforme";price=3999;category="Sports";stockQuantity=80;productAvaiilabel=$true;releaseDate="01-01-2024";imageUrl="https://picsum.photos/seed/yoga-mat-exercise/400/400"},
  @{name="Garmin Forerunner 265";description="GPS running smartwatch with full-color AMOLED display and advanced training metrics.";brand="Garmin";price=34999;category="Sports";stockQuantity=25;productAvaiilabel=$true;releaseDate="20-02-2024";imageUrl="https://picsum.photos/seed/garmin-smartwatch-sports/400/400"},
  @{name="The Ordinary Hyaluronic Acid";description="2% HA with B5. Supports hydration and improves surface skin texture. Vegan formula.";brand="The Ordinary";price=799;category="Beauty";stockQuantity=120;productAvaiilabel=$true;releaseDate="01-04-2023";imageUrl="https://picsum.photos/seed/skincare-serum-bottle/400/400"},
  @{name="MacBook Pro 14 M3";description="M3 chip delivers exceptional performance. Liquid Retina XDR display, 18hr battery life.";brand="Apple";price=199900;category="Electronics";stockQuantity=10;productAvaiilabel=$true;releaseDate="02-11-2023";imageUrl="https://picsum.photos/seed/macbook-pro-laptop/400/400"},
  @{name="Adidas Ultraboost 23";description="A responsive boost midsole with a snug primeknit upper. Born for long distance comfort.";brand="Adidas";price=14999;category="Clothing";stockQuantity=60;productAvaiilabel=$true;releaseDate="15-02-2024";imageUrl="https://picsum.photos/seed/adidas-running-shoes/400/400"},
  @{name="Bose QuietComfort 45";description="Proprietary Bose acoustic technology for world-class noise cancellation and sound quality.";brand="Bose";price=26999;category="Electronics";stockQuantity=35;productAvaiilabel=$true;releaseDate="10-09-2023";imageUrl="https://picsum.photos/seed/bose-headphones-white/400/400"}
)

Write-Host "Starting product seeding..." -ForegroundColor Cyan
Write-Host "Backend URL: $BASE_URL" -ForegroundColor Gray
Write-Host ""

$success = 0
$failed = 0

foreach ($p in $products) {
  try {
    Write-Host "  Adding: $($p.name)..." -NoNewline

    # Download image bytes
    $imgBytes = (Invoke-WebRequest -Uri $p.imageUrl -UseBasicParsing).Content

    # Build product JSON (exclude imageUrl)
    $productObj = [ordered]@{
      name             = $p.name
      description      = $p.description
      brand            = $p.brand
      price            = $p.price
      category         = $p.category
      stockQuantity    = $p.stockQuantity
      productAvaiilabel = $p.productAvaiilabel
      releaseDate      = $p.releaseDate
    }
    $productJson = $productObj | ConvertTo-Json -Compress

    # Build multipart body manually
    $boundary = "----FormBoundary" + [System.Guid]::NewGuid().ToString("N")
    $CRLF = [System.Text.Encoding]::ASCII.GetBytes("`r`n")
    $enc = [System.Text.Encoding]::GetEncoding("iso-8859-1")

    $ms = New-Object System.IO.MemoryStream

    # Part 1: product JSON
    $part1Header = "--$boundary`r`nContent-Disposition: form-data; name=`"product`"`r`nContent-Type: application/json`r`n`r`n"
    $part1Bytes = $enc.GetBytes($part1Header + $productJson + "`r`n")
    $ms.Write($part1Bytes, 0, $part1Bytes.Length)

    # Part 2: image
    $part2Header = "--$boundary`r`nContent-Disposition: form-data; name=`"image`"; filename=`"product.jpg`"`r`nContent-Type: image/jpeg`r`n`r`n"
    $part2HeaderBytes = $enc.GetBytes($part2Header)
    $ms.Write($part2HeaderBytes, 0, $part2HeaderBytes.Length)
    $ms.Write($imgBytes, 0, $imgBytes.Length)
    $part2Footer = $enc.GetBytes("`r`n--$boundary--`r`n")
    $ms.Write($part2Footer, 0, $part2Footer.Length)

    $bodyBytes = $ms.ToArray()
    $ms.Dispose()

    $response = Invoke-WebRequest -Uri $BASE_URL -Method POST `
      -ContentType "multipart/form-data; boundary=$boundary" `
      -Body $bodyBytes `
      -UseBasicParsing

    $json = $response.Content | ConvertFrom-Json
    Write-Host " OK (ID: $($json.id))" -ForegroundColor Green
    $success++
    Start-Sleep -Milliseconds 200

  } catch {
    Write-Host " FAILED: $($_.Exception.Message)" -ForegroundColor Red
    $failed++
  }
}

Write-Host ""
Write-Host "Seeding complete!" -ForegroundColor Cyan
Write-Host "  Success: $success  |  Failed: $failed" -ForegroundColor $(if ($failed -eq 0) { "Green" } else { "Yellow" })
