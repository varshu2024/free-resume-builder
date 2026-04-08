from xhtml2pdf import pisa
from io import BytesIO

def generate_resume_pdf(resume_data: dict, template_id: str = "classic"):
    # Simple HTML generator based on resume_data
    # In a real app, this would use Jinja2 + CSS templates match frontend
    
    personal = resume_data.get("personalInfo", {})
    summary = resume_data.get("summary", "")
    
    html = f"""
    <html>
    <head>
        <style>
            @page {{ size: a4; margin: 1cm; }}
            body {{ font-family: Helvetica, Arial, sans-serif; line-height: 1.4; color: #333; }}
            .header {{ text-align: center; border-bottom: 2px solid #3366ff; padding-bottom: 10px; margin-bottom: 20px; }}
            .name {{ font-size: 24pt; font-weight: bold; color: #3366ff; }}
            .contact {{ font-size: 10pt; color: #666; margin-top: 5px; }}
            .section-title {{ font-size: 14pt; font-weight: bold; color: #3366ff; border-bottom: 1px solid #eee; margin-top: 20px; margin-bottom: 10px; }}
            .summary {{ font-size: 11pt; margin-bottom: 20px; }}
            .item {{ margin-bottom: 15px; }}
            .item-header {{ font-weight: bold; font-size: 12pt; }}
            .item-sub {{ font-style: italic; font-size: 10pt; color: #666; }}
            .bullets {{ margin-left: 20px; }}
        </style>
    </head>
    <body>
        <div class="header">
            <div class="name">{personal.get('firstName', '')} {personal.get('lastName', '')}</div>
            <div class="contact">
                {personal.get('email', '')} | {personal.get('phone', '')} | {personal.get('location', '')}<br/>
                {personal.get('linkedin', '')} | {personal.get('website', '')}
            </div>
        </div>
        
        <div class="section-title">PROFESSIONAL SUMMARY</div>
        <div class="summary">{summary}</div>
        
        <div class="section-title">WORK EXPERIENCE</div>
        <!-- Loop experience here -->
    </body>
    </html>
    """
    
    result = BytesIO()
    pisa_status = pisa.CreatePDF(html, dest=result)
    
    if pisa_status.err:
        raise Exception("Error generating PDF")
    
    return result.getvalue()
