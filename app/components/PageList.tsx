interface Page {
    id: number;
    text: string;
}

interface PageListProps {
    pages: Page[];
    currentPage: number;
    onPageChange: (index: number) => void;
    onAddPage: () => void;
}

export default function PageList({ pages, currentPage, onPageChange, onAddPage }: PageListProps) {
    return (
        <>
            {pages.map((page, index) => (
                <button
                    key={page.id}
                    onClick={() => onPageChange(index)}
                    className={`px-2 py-1 rounded border text-xs ${
                        index === currentPage
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-gray-600 text-white border-gray-600 hover:bg-gray-500'
                    }`}
                >
                    Page {page.id}
                </button>
            ))}
            <button
                onClick={onAddPage}
                className="px-2 py-1 bg-green-600 text-white rounded border border-green-600 text-xs"
            >
                Add Page
            </button>
        </>
    );
}