from jinja2 import Environment, FileSystemLoader
import os

class PDFGenerator:
    def __init__(self, template_dir: str = "templates"):
        self.env = Environment(loader=FileSystemLoader(template_dir))

    def generate_html(self, data: dict, template_name: str = "resume_template.html") -> str:
        template = self.env.get_template(template_name)
        # Unpack data so variables are available directly in the template
        return template.render(**data)

    def save_pdf(self, html_content: str, output_path: str = "output/resume.pdf"):
        # This will eventually use pyppeteer or weasyprint.
        # For now, it just saves the HTML for debugging.
        with open(output_path.replace(".pdf", ".html"), "w") as f:
            f.write(html_content)
        print(f"Generated HTML resume at {output_path.replace('.pdf', '.html')}")
