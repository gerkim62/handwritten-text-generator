interface PageEditorProps {
    pageId: number;
    text: string;
    onTextChange: (text: string) => void;
    selectedFont: string;
}

export default function PageEditor({ pageId, text, onTextChange, selectedFont }: PageEditorProps) {
    return (
        <div
            id={`page-${pageId - 1}`}
            style={{
                border: 'none',
                padding: '20px',
                width: '794px',
                height: '1123px',
                backgroundColor: '#ffffff',
                backgroundImage: `
                    linear-gradient(90deg, transparent 98%, #e5e7eb 98%, #e5e7eb 100%),
                    repeating-linear-gradient(0deg, transparent, transparent 28px, #e5e7eb 28px, #e5e7eb 29px)
                `,
                backgroundSize: '100% 100%, 100% 29px',
                backgroundPosition: '0 0, 0 0',
                lineHeight: '29px',
                boxShadow: '0 0 10px rgba(0,0,0,0.1)'
            }}
        >
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px', color: '#000000' }}>Page {pageId}</h2>
            <textarea
                value={text}
                onChange={(e) => onTextChange(e.target.value)}
                placeholder="Write your text here..."
                style={{
                    width: '100%',
                    height: 'calc(100% - 40px)',
                    padding: '8px',
                    border: 'none',
                    outline: 'none',
                    resize: 'none',
                    fontSize: '1.125rem',
                    fontFamily: selectedFont,
                    color: '#000080',
                    backgroundColor: 'transparent',
                    lineHeight: '29px'
                }}
            />
        </div>
    );
}