interface ExportButtonProps {
    pagesLength: number;
    onExport: () => void;
}

export default function ExportButton({ pagesLength, onExport }: ExportButtonProps) {
    return (
        <button
            onClick={onExport}
            className="px-2 py-1 bg-red-600 text-white rounded border border-red-600 text-xs"
            disabled={pagesLength === 0}
        >
            Export to PDF
        </button>
    );
}