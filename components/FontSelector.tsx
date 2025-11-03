import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FontSelectorProps {
  fonts: { name: string; value: string }[];
  selectedFont: string;
  onFontChange: (font: string) => void;
}

export default function FontSelector({ fonts, selectedFont, onFontChange }: FontSelectorProps) {
  return (
    <div>
      <label className="text-sm font-medium mb-2 block">
        Font Style
      </label>
      <Select value={selectedFont} onValueChange={onFontChange}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {fonts.map((font) => (
            <SelectItem key={font.value} value={font.value}>
              {font.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}