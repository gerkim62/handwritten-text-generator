interface FontSelectorProps {
    selectedFont: string;
    onFontChange: (font: string) => void;
}

export default function FontSelector({ selectedFont, onFontChange }: FontSelectorProps) {
    const fonts = [
        { value: 'Arial', label: 'Arial' },
        { value: 'Eager', label: 'Eager' },
        { value: 'NewFrench', label: 'New French' },
        { value: 'cursive', label: 'Cursive' },
    ];

    return (
        <select
            value={selectedFont}
            onChange={(e) => onFontChange(e.target.value)}
            className="border border-gray-600 rounded px-2 py-1 bg-gray-700 text-white text-xs"
        >
            {fonts.map((font) => (
                <option key={font.value} value={font.value}>
                    {font.label}
                </option>
            ))}
        </select>
    );
}