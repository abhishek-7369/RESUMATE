// PDF Text Extraction Service using pdfjs-dist

let pdfjsLib = null;

async function getPdfJs() {
  if (pdfjsLib) return pdfjsLib;
  try {
    const pdfjs = await import('pdfjs-dist');
    // Set worker src
    if (typeof window !== 'undefined') {
      pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version || '4.10.38'}/pdf.worker.min.mjs`;
    }
    pdfjsLib = pdfjs;
    return pdfjsLib;
  } catch (err) {
    console.warn('pdfjs-dist load fallback', err);
    return null;
  }
}

export async function extractTextFromPdf(arrayBuffer) {
  try {
    const pdfjs = await getPdfJs();
    if (!pdfjs) {
      throw new Error('PDF.js could not be loaded');
    }

    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(' ');
      fullText += pageText + '\n\n';
    }

    return fullText.trim();
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to extract text from PDF file. Please try pasting the text directly.');
  }
}
