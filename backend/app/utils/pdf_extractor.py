import pypdf
import io

def extract_text_from_pdf(file_content: bytes) -> str:
    """
    Extracts plain text from a PDF file using pypdf.
    """
    try:
        pdf_file = io.BytesIO(file_content)
        reader = pypdf.PdfReader(pdf_file)
        text = ""
        for page in reader.pages:
            content = page.extract_text()
            if content:
                text += content + "\n"
        return text.strip()
    except Exception as e:
        print(f"Error extracting PDF text: {e}")
        return ""
