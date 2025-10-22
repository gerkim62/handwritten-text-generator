'use client';

import { useState } from 'react';
import domtoimage from 'dom-to-image';
import jsPDF from 'jspdf';
import FontSelector from './components/FontSelector';
import PageList from './components/PageList';
import PageEditor from './components/PageEditor';
import ExportButton from './components/ExportButton';

interface Page {
  id: number;
  text: string;
}

export default function Home() {
  const [pages, setPages] = useState<Page[]>([{ id: 1, text: '' }]);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedFont, setSelectedFont] = useState('Eager');

  const addPage = () => {
    const newPage: Page = { id: pages.length + 1, text: '' };
    setPages([...pages, newPage]);
    setCurrentPage(pages.length);
  };

  const updateText = (text: string) => {
    const newPages = [...pages];
    newPages[currentPage].text = text;
    setPages(newPages);
  };

  const resetAllPages = () => {
    setPages([{ id: 1, text: '' }]);
    setCurrentPage(0);
  };

  const exportToPDF = async () => {
    const pdf = new jsPDF();
    const originalPage = currentPage;
    for (let i = 0; i < pages.length; i++) {
      setCurrentPage(i);
      await new Promise(resolve => setTimeout(resolve, 200)); // wait for render
      const pageElement = document.getElementById(`page-${i}`);
      if (pageElement) {
        const imgData = await domtoimage.toPng(pageElement);
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
      }
    }
    setCurrentPage(originalPage);
    pdf.save('handwritten-text.pdf');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Ribbon */}
      <div className="bg-gray-800 text-white p-2 shadow-lg sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-2">
          <h1 className="text-sm font-bold text-white">Handwritten Text Generator</h1>
          <FontSelector selectedFont={selectedFont} onFontChange={setSelectedFont} />
          <PageList
            pages={pages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onAddPage={addPage}
          />
          <ExportButton pagesLength={pages.length} onExport={exportToPDF} />
          <button onClick={resetAllPages} className="px-2 py-1 bg-yellow-600 text-white rounded border border-yellow-600 text-xs">Reset</button>
        </div>
      </div>

      {/* Page Editor */}
      <div className="flex-1 bg-gray-100 p-4 flex justify-center items-center">
        <PageEditor
          pageId={pages[currentPage].id}
          text={pages[currentPage].text}
          onTextChange={updateText}
          selectedFont={selectedFont}
        />
      </div>
    </div>
  );
}
