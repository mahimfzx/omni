(function() {
    // 1. Inject Head Elements (Meta, Title, Links, Styles, Tailwind Config)
    window.tailwind = {
        config: {
            theme: {
                extend: {
                    colors: {
                        primary: '#10b981', // Emerald 500
                        secondary: '#3b82f6', // Blue 500
                    },
                    boxShadow: {
                        '3d': '4px 4px 0px 0px rgba(16, 185, 129, 0.2)',
                    }
                }
            }
        }
    };

    document.head.insertAdjacentHTML('beforeend', `
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OmniQR Pro | 4x Grid (100mm) FIXED</title>
        
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
        
        <style>
            body {
                font-family: 'Inter', sans-serif;
                background: linear-gradient(135deg, #f0fdf4 0%, #eff6ff 100%);
                min-height: 100vh;
            }
            .loader {
                border: 4px solid #e5e7eb;
                border-top: 4px solid #10b981;
                border-radius: 50%;
                width: 24px;
                height: 24px;
                animation: spin 1s linear infinite;
            }
            @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            
            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            .preview-img { max-width: 100%; max-height: 250px; object-fit: contain; }
        </style>
    `);

    // Apply original Body Classes
    document.body.className = "text-gray-800";

    // 2. Inject Body HTML Content
    document.body.innerHTML = `
        <nav class="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div class="max-w-6xl mx-auto px-4">
                <div class="flex justify-between items-center h-16">
                    <div class="flex items-center gap-2">
                        <i class="fa-solid fa-qrcode text-primary text-2xl"></i>
                        <span class="font-bold text-xl text-gray-800">OmniQR <span class="text-xs bg-primary text-white px-2 py-0.5 rounded-full">Lite</span></span>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="switchTab('encode')" id="tab-encode" class="px-4 py-2 rounded-lg font-bold text-sm bg-primary text-white shadow-3d transition-transform active:translate-y-1 active:shadow-none">Generator</button>
                        <button onclick="switchTab('decode')" id="tab-decode" class="px-4 py-2 rounded-lg font-bold text-sm bg-white text-gray-600 border border-gray-300 hover:bg-gray-50 transition">Decoder</button>
                    </div>
                </div>
            </div>
        </nav>

        <main class="max-w-4xl mx-auto px-4 py-8">
            
            <div id="encode-section" class="space-y-6">
                <div class="text-center mb-8">
                    <h1 class="text-3xl font-extrabold text-gray-900">Ultra-Light PDF Generator</h1>
                    <p class="text-gray-500 text-sm mt-2">Maximum Compression (Level 9). **4 QRs Per Page (approx 100mm each)**.</p>
                </div>

                <div class="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg text-center">
                    <input type="file" id="fileInput" class="hidden" onchange="processFile(this.files[0])">
                    
                    <div class="flex flex-col gap-4 items-center">
                        <button onclick="document.getElementById('fileInput').click()" class="w-full sm:w-64 h-32 border-2 border-dashed border-primary/30 rounded-xl flex flex-col items-center justify-center hover:bg-emerald-50 transition cursor-pointer group">
                            <i class="fa-solid fa-cloud-arrow-up text-4xl text-primary mb-2 group-hover:scale-110 transition"></i>
                            <span class="font-semibold text-gray-700">Upload File</span>
                            <span class="text-xs text-gray-400">Supports all file types</span>
                        </button>
                    </div>
                </div>

                <div id="encoderStatus" class="hidden">
                    <div class="flex flex-col items-center justify-center bg-emerald-50 text-emerald-800 p-6 rounded-lg mb-4 border border-emerald-100">
                        <div class="loader mb-3 w-10 h-10 border-4"></div>
                        <span id="encodeMsg" class="font-mono text-sm font-bold">Processing...</span>
                        <span class="text-xs text-emerald-600 mt-1">Generating optimized 4x Grid PDF</span>
                    </div>
                </div>

                <div id="encoderResult" class="hidden bg-white rounded-2xl p-6 border border-gray-200 shadow-lg animate-fade-in">
                    <div class="flex flex-col items-center text-center">
                        <div class="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                            <i class="fa-solid fa-check text-3xl"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-800">PDF Ready!</h3>
                        <p class="text-gray-500 text-sm mt-1 mb-6" id="resultStats">Generated QRs.</p>
                        
                        <button onclick="downloadGeneratedPDF()" class="w-full sm:w-auto px-8 py-3 bg-gray-900 text-white rounded-xl font-bold shadow-lg hover:bg-gray-800 transition transform hover:-translate-y-1">
                            <i class="fa-solid fa-download mr-2"></i> Download PDF
                        </button>
                        <p class="text-xs text-gray-400 mt-3">4x 100mm QRs per page for efficiency.</p>
                    </div>
                </div>
            </div>

            <div id="decode-section" class="hidden space-y-6">
                <div class="text-center mb-8">
                    <h1 class="text-3xl font-extrabold text-gray-900">Scan & Restore (Grid 4x)</h1>
                    <p class="text-gray-500 text-sm mt-2">Upload the PDF to extract the original file. Scans 4 specific zones.</p>
                </div>

                <div class="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
                    <div onclick="document.getElementById('decodeInput').click()" class="border-2 border-dashed border-blue-300 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-50 transition">
                        <input type="file" id="decodeInput" class="hidden" accept=".pdf,image/*" multiple onchange="handleDecoderInput(event)">
                        <i class="fa-solid fa-eye text-5xl text-blue-500 mb-4"></i>
                        <span class="text-lg font-bold text-gray-700">Upload PDF / Image</span>
                        <span class="text-sm text-gray-500 mt-1">Targeted Grid Scanning</span>
                    </div>
                </div>

                <div id="scanProgress" class="hidden space-y-3">
                    <div class="flex justify-between text-sm font-medium text-gray-700">
                        <span id="scanStatus">Scanning Pages...</span>
                        <span id="foundParts" class="text-blue-600">Found: 0/0</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div id="progressBar" class="bg-blue-600 h-2.5 rounded-full" style="width: 0%"></div>
                    </div>
                    <div id="previewContainer" class="flex gap-2 overflow-x-auto py-2 no-scrollbar h-24">
                    </div>
                </div>

                <div id="decodeSuccess" class="hidden bg-white rounded-2xl p-6 border border-green-200 shadow-lg">
                    <div class="text-center">
                        <i class="fa-solid fa-file-circle-check text-4xl text-green-500 mb-2"></i>
                        <h3 class="text-xl font-bold text-green-900">File Recovered!</h3>
                        <p id="recoveredFileName" class="text-green-700 font-mono text-sm mb-4">file.name</p>
                    </div>

                    <div id="recoveredPreview" class="my-4 flex justify-center max-h-64 overflow-y-auto border border-gray-200 p-2 rounded-lg bg-gray-50">
                        </div>
                    
                    <button id="downloadFileBtn" class="w-full mt-4 px-6 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition">
                        <i class="fa-solid fa-download mr-2"></i> Download Original File
                    </button>
                </div>
            </div>

        </main>
    `;

    // 3. Sequential External Script Handler
    function loadScript(url, callback) {
        var script = document.createElement("script");
        script.type = "text/javascript";
        script.src = url;
        script.onload = function() {
            if (callback) callback();
        };
        document.head.appendChild(script);
    }

    // 4. Internal JS Logic
    function initSystem() {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        // === GLOBAL VARIABLES ===
        let generatedPDFBlob = null;
        
        // === TABS ===
        function switchTab(tab) {
            document.getElementById('encode-section').classList.toggle('hidden', tab !== 'encode');
            document.getElementById('decode-section').classList.toggle('hidden', tab !== 'decode');
            
            const activeClass = "px-4 py-2 rounded-lg font-bold text-sm bg-primary text-white shadow-3d transition-transform active:translate-y-1 active:shadow-none";
            const inactiveClass = "px-4 py-2 rounded-lg font-bold text-sm bg-white text-gray-600 border border-gray-300 hover:bg-gray-50 transition";

            document.getElementById('tab-encode').className = tab === 'encode' ? activeClass : inactiveClass;
            document.getElementById('tab-decode').className = tab === 'decode' ? activeClass.replace('bg-primary', 'bg-secondary') : inactiveClass;
        }

        // ==========================================
        // 1. ENCODER (4 QRs Per Page - 100mm Layout)
        // ==========================================

        async function processFile(file) {
            if (!file) return;

            // Trigger Spinner Immediately
            document.getElementById('encoderStatus').classList.remove('hidden');
            document.getElementById('encoderResult').classList.add('hidden');
            document.getElementById('encodeMsg').innerText = "Compressing & Calculating...";
            
            // Allow UI to update before heavy processing
            await new Promise(r => setTimeout(r, 50));

            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const rawData = new Uint8Array(e.target.result);
                    
                    const compressed = pako.deflate(rawData, { level: 9 }); 
                    const binaryString = Array.from(compressed, byte => String.fromCharCode(byte)).join('');
                    const base64String = btoa(binaryString);

                    const CHUNK_SIZE = 1200; 
                    const totalChunks = Math.ceil(base64String.length / CHUNK_SIZE);
                    const meta = { n: file.name, m: file.type };

                    document.getElementById('encodeMsg').innerText = `Generating ${totalChunks} QRs (4 per page)...`;
                    // Allow UI update
                    await new Promise(r => setTimeout(r, 20));

                    const qrImages = [];
                    for (let i = 0; i < totalChunks; i++) {
                        const dataSlice = base64String.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
                        const payload = JSON.stringify({ h: meta, i: i, t: totalChunks, d: dataSlice });
                        
                        const imgData = await generateTinyQR(payload);
                        qrImages.push(imgData);
                    }

                    document.getElementById('encodeMsg').innerText = "Compiling PDF...";
                    await createOptimizedPDF(qrImages, meta.n);

                    document.getElementById('encoderStatus').classList.add('hidden');
                    document.getElementById('encoderResult').classList.remove('hidden');
                    document.getElementById('resultStats').innerText = `Total Parts: ${totalChunks} | Pages: ${Math.ceil(totalChunks/4)}`;

                } catch (err) {
                    alert("Error: " + err.message);
                    document.getElementById('encoderStatus').classList.add('hidden');
                }
            };
            reader.readAsArrayBuffer(file);
        }

        function generateTinyQR(text) {
            return new Promise((resolve) => {
                const qr = qrcode(0, 'M');
                qr.addData(text);
                qr.make();
                
                const count = qr.getModuleCount();
                const scale = 1; 
                const padding = 1;
                const size = (count + (padding * 2)) * scale;

                const canvas = document.createElement('canvas');
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                
                ctx.fillStyle = '#FFFFFF';
                ctx.fillRect(0,0, size, size);
                
                ctx.fillStyle = '#000000';
                for (let r = 0; r < count; r++) {
                    for (let c = 0; c < count; c++) {
                        if (qr.isDark(r, c)) {
                            ctx.fillRect((c + padding) * scale, (r + padding) * scale, scale, scale);
                        }
                    }
                }
                
                resolve(canvas.toDataURL('image/png', 0.9)); 
            });
        }

        async function createOptimizedPDF(qrImages, filename) {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({ 
                orientation: 'p', 
                unit: 'mm', 
                format: 'a4',
                compress: true 
            });
            
            // Grid Configuration (Must match Decoder)
            const qrSize = 98; 
            const col1 = 5;
            const col2 = 107;
            const row1 = 20;
            const row2 = 125;

            const positions = [
                { x: col1, y: row1 }, // Top Left
                { x: col2, y: row1 }, // Top Right
                { x: col1, y: row2 }, // Bottom Left
                { x: col2, y: row2 }  // Bottom Right
            ];

            let chunksProcessed = 0;

            for(let i = 0; i < qrImages.length; i++) {
                if (i > 0 && i % 4 === 0) {
                    doc.addPage();
                }

                const posIndex = i % 4;
                const pos = positions[posIndex];
                const imgData = qrImages[i];

                if (posIndex === 0) {
                     doc.setFontSize(10);
                     doc.text(`File: ${filename} | Batch: ${Math.floor(i/4) + 1}`, 105, 10, { align: 'center' });
                }
                
                doc.setFontSize(8);
                doc.addImage(imgData, 'PNG', pos.x, pos.y, qrSize, qrSize, undefined, 'FAST');
                doc.text(`Part ${i + 1}`, pos.x + (qrSize/2), pos.y + qrSize + 4, { align: 'center' });
            }

            generatedPDFBlob = doc.output('blob');
        }

        function downloadGeneratedPDF() {
            if (!generatedPDFBlob) return;
            const url = URL.createObjectURL(generatedPDFBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = "OmniQR_4xGrid_100mm.pdf";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }

        // ==========================================
        // 2. DECODER (FIXED: TARGETED COORDINATE SCANNING)
        // ==========================================

        async function handleDecoderInput(event) {
            const files = Array.from(event.target.files);
            if (files.length === 0) return;

            const progressSection = document.getElementById('scanProgress');
            const previewContainer = document.getElementById('previewContainer');
            const statusText = document.getElementById('scanStatus');
            const partsText = document.getElementById('foundParts');
            
            progressSection.classList.remove('hidden');
            document.getElementById('decodeSuccess').classList.add('hidden');
            previewContainer.innerHTML = '';
            
            // RESET TRACKERS
            let foundChunks = new Map();
            let totalChunks = 0;
            let metaData = null;
            partsText.innerText = `Found: 0/0`; 
            document.getElementById('progressBar').classList.remove('bg-red-500'); 

            const pdfFiles = files.filter(f => f.type === 'application/pdf');
            const imgFiles = files.filter(f => f.type.startsWith('image/'));

            // 1. PDF SCANNING LOOP
            for (const pdfFile of pdfFiles) {
                const arrayBuffer = await pdfFile.arrayBuffer();
                const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
                
                for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                    const percent = Math.round((pageNum / pdf.numPages) * 100);
                    document.getElementById('progressBar').style.width = `${percent}%`;
                    statusText.innerText = `Scanning Page ${pageNum}/${pdf.numPages} (4 Zones)`;

                    const page = await pdf.getPage(pageNum);
                    
                    // CRITICAL FIX: Scale reduced to 3.0. 
                    // Too high scale causes jsQR to fail on browser memory limits or timeout.
                    // 3.0 is plenty for 100mm QR codes.
                    const scale = 3.0; 
                    const viewport = page.getViewport({ scale });
                    
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d', { willReadFrequently: true });
                    canvas.width = viewport.width;
                    canvas.height = viewport.height;
                    
                    // White background to prevent transparency issues
                    ctx.fillStyle = "white";
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    
                    ctx.imageSmoothingEnabled = false;
                    await page.render({ canvasContext: ctx, viewport: viewport }).promise;

                    if(pageNum <= 3) {
                        const thumb = document.createElement('img');
                        thumb.src = canvas.toDataURL();
                        thumb.className = "h-20 w-auto border rounded shadow bg-white";
                        previewContainer.appendChild(thumb);
                    }

                    // *** FIXED: TARGETED GRID SCANNING ***
                    // Instead of blind quadrants, we look at specific mm coordinates
                    await scanTargetedGrid(ctx, canvas.width, canvas.height, foundChunks, (meta, total) => {
                        metaData = meta;
                        totalChunks = total;
                        partsText.innerText = `Found: ${foundChunks.size}/${totalChunks}`;
                    });
                    
                    partsText.innerText = `Found: ${foundChunks.size}/${totalChunks || '?'}`;
                }
            }
            
            // 2. IMAGE SCANNING
             for (const imgFile of imgFiles) {
                statusText.innerText = `Scanning Image: ${imgFile.name}`;
                const data = await scanImageFile(imgFile);
                if (data) processQRData(data, foundChunks, (m, t) => { metaData = m; totalChunks = t; });
                partsText.innerText = `Found: ${foundChunks.size}/${totalChunks || '?'}`;
            }

            statusText.innerText = `Scan Complete.`;

            // Final Check
            if (totalChunks > 0 && foundChunks.size === totalChunks) {
                reconstructFile(foundChunks, totalChunks, metaData);
            } else {
                document.getElementById('scanStatus').innerText = "Scan Failed: Data Incomplete!";
                document.getElementById('progressBar').style.width = '100%';
                document.getElementById('progressBar').classList.add('bg-red-500');
                
                const alertMessage = totalChunks === 0 
                    ? "Error: No QR codes detected. Try uploading the PDF again."
                    : `Incomplete Data! Found ${foundChunks.size} of ${totalChunks} parts.`;

                alert(alertMessage);
            }
        }

        // *** THIS IS THE FIX ***
        async function scanTargetedGrid(ctx, pxWidth, pxHeight, chunksMap, setMeta) {
            
            // A4 in mm: 210 x 297
            // Calculate scale ratio (Pixels per MM)
            const ppm = pxWidth / 210;

            // These coordinates MATCH the PDF Generator exactly
            // We widen the search area slightly (+/- 2mm) to account for slight misalignment
            const qrSizeMM = 98;
            const searchW = qrSizeMM + 4; 
            const searchH = qrSizeMM + 4;

            const targetsMM = [
                { x: 5 - 2, y: 20 - 2 },   // Top Left
                { x: 107 - 2, y: 20 - 2 }, // Top Right
                { x: 5 - 2, y: 125 - 2 },  // Bottom Left
                { x: 107 - 2, y: 125 - 2 } // Bottom Right
            ];

            for(let t of targetsMM) {
                // Convert MM to Pixels
                let x = Math.floor(t.x * ppm);
                let y = Math.floor(t.y * ppm);
                let w = Math.ceil(searchW * ppm);
                let h = Math.ceil(searchH * ppm);

                // Boundary Checks
                if(x < 0) x = 0;
                if(y < 0) y = 0;
                if(x + w > pxWidth) w = pxWidth - x;
                if(y + h > pxHeight) h = pxHeight - y;

                if (w > 0 && h > 0) {
                    const cellData = ctx.getImageData(x, y, w, h);
                    const code = jsQR(cellData.data, w, h);
                    
                    if(code) {
                        processQRData(code.data, chunksMap, setMeta);
                    }
                }
            }
        }

        function scanImageFile(file) {
            return new Promise(resolve => {
                const reader = new FileReader();
                reader.onload = e => {
                    const img = new Image();
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        // Moderate scale for images
                        const scale = 2; 
                        canvas.width = img.width * scale;
                        canvas.height = img.height * scale;
                        const ctx = canvas.getContext('2d');
                        
                        ctx.fillStyle = "white";
                        ctx.fillRect(0,0, canvas.width, canvas.height);
                        
                        ctx.imageSmoothingEnabled = false;
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                        const idata = ctx.getImageData(0,0, canvas.width, canvas.height);
                        const code = jsQR(idata.data, canvas.width, canvas.height);
                        resolve(code ? code.data : null);
                    };
                    img.src = e.target.result;
                };
                reader.readAsDataURL(file);
            });
        }

        function processQRData(jsonStr, map, setMetaCallback) {
            try {
                const p = JSON.parse(jsonStr);
                if (p.i !== undefined && typeof p.i === 'number' && p.d && p.t !== undefined && typeof p.t === 'number' && p.h) {
                    if(!map.has(p.i)){
                        map.set(p.i, p.d);
                        setMetaCallback(p.h, p.t);
                    }
                }
            } catch (e) { }
        }

        function reconstructFile(map, total, meta) {
            document.getElementById('scanProgress').classList.add('hidden');
            document.getElementById('decodeSuccess').classList.remove('hidden');
            document.getElementById('recoveredFileName').innerText = meta.n;
            document.getElementById('recoveredPreview').innerHTML = '';
            document.getElementById('progressBar').classList.remove('bg-red-500');

            let b64 = '';
            for(let i=0; i<total; i++) {
                if(map.has(i)) b64 += map.get(i);
                else {
                    alert("Fatal Error: Missing chunk " + i);
                    return;
                }
            }
            
            const binStr = atob(b64);
            const bytes = new Uint8Array(binStr.length);
            for(let i=0; i<binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
            
            try {
                const original = pako.inflate(bytes);
                const blob = new Blob([original], { type: meta.m });
                const url = URL.createObjectURL(blob);
                
                // === PREVIEW LOGIC ===
                const previewContainer = document.getElementById('recoveredPreview');
                
                if (meta.m.startsWith('image/')) {
                    const img = document.createElement('img');
                    img.src = url;
                    img.className = "preview-img mx-auto";
                    previewContainer.appendChild(img);
                } else if (meta.m.startsWith('text/')) {
                    if (original.length < 5 * 1024) { 
                        const text = new TextDecoder().decode(original);
                        const pre = document.createElement('pre');
                        pre.className = "text-sm text-gray-700 whitespace-pre-wrap font-mono p-2";
                        pre.textContent = text;
                        previewContainer.appendChild(pre);
                    } else {
                        previewContainer.innerHTML = `<p class="text-sm text-center text-gray-500">Preview not available for large text files.</p>`;
                    }
                } else if (meta.m.startsWith('application/pdf')) {
                    previewContainer.innerHTML = `<div class="p-4 text-center text-gray-700">
                        <i class="fa-solid fa-file-pdf text-4xl text-red-500 mb-2"></i>
                        <p class="font-semibold">PDF File</p>
                        <p class="text-xs text-gray-500">Click Download to view.</p>
                    </div>`;
                } else {
                    previewContainer.innerHTML = `<div class="p-4 text-center text-gray-700">
                        <i class="fa-solid fa-file-alt text-4xl text-gray-500 mb-2"></i>
                        <p class="font-semibold">File Type: ${meta.m}</p>
                        <p class="text-xs text-gray-500">No built-in preview available.</p>
                    </div>`;
                }
                // === END PREVIEW LOGIC ===

                const btn = document.getElementById('downloadFileBtn');
                btn.onclick = () => {
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = "Recovered_" + meta.n;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                };
            } catch(e) {
                alert("Decompression Error: " + e.message);
            }
        }

        // Export functions to global scope so HTML inline onclick handlers can access them
        window.switchTab = switchTab;
        window.processFile = processFile;
        window.downloadGeneratedPDF = downloadGeneratedPDF;
        window.handleDecoderInput = handleDecoderInput;
    }

    // 5. Execution Pipeline (Sequential Script Loading)
    loadScript("https://cdn.tailwindcss.com", function() {
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/pako/2.1.0/pako.min.js", function() {
            loadScript("https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js", function() {
                loadScript("https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js", function() {
                    loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js", function() {
                        loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", function() {
                            initSystem();
                        });
                    });
                });
            });
        });
    });

})();
