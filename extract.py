import os
import json
import docx

def parse_docx(file_path):
    doc = docx.Document(file_path)
    paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
    return paragraphs

def main():
    docs_dir = 'assets/docs'
    data = []
    for filename in os.listdir(docs_dir):
        if filename.endswith('.docx'):
            filepath = os.path.join(docs_dir, filename)
            paragraphs = parse_docx(filepath)
            
            # The title will be the filename without the extension, nicely formatted
            title = filename.replace('.docx', '').replace('_', ' ').title()
            
            # We'll try to extract sections (e.g. bold or caps text could be headings, but as raw paragraphs it might be hard to distinguish). Let's just group them into an array of strings.
            
            item = {
                "title": title,
                "paragraphs": paragraphs
            }
            data.append(item)
            
    with open('conditions.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

if __name__ == '__main__':
    main()
