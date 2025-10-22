interface PageEditorProps {
    pageId: number;
    text: string;
    onTextChange: (text: string) => void;
    selectedFont: string;
}

export default function PageEditor({ pageId, text, onTextChange, selectedFont }: PageEditorProps) {
    const lines = Array.from({ length: 38 }, (_, i) => (
        <div
            key={i}
            className="absolute border-t border-gray-300"
            style={{ top: `${59 + i * 29}px`, left: '20px', width: 'calc(100% - 40px)' }}
        />
    ));

    return (
        <div
            id={`page-${pageId - 1}`}
            style={{
                position: 'relative',
                width: '794px',
                height: '1123px',
                backgroundColor: '#fafafa',
                backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.03) 1px, transparent 0)',
                backgroundSize: '20px 20px',
                padding: '20px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3), inset 0 0 50px rgba(0,0,0,0.05)',
                transform: 'rotate(0.2deg)',
                transformOrigin: 'center',
                borderRadius: '5px'
            }}
        >
            {lines}
            <h2 style={{ fontSize: '1.25rem', marginBottom: '8px', color: 'transparent', position: 'relative', zIndex: 1 }}>Page {pageId}</h2>
            <textarea
                value={text}
                onChange={(e) => onTextChange(e.target.value)}
                placeholder="Write your text here..."
                style={{
                    position: 'relative',
                    zIndex: 1,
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