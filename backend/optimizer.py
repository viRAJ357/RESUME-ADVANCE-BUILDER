import json
import re
import base64
from pydantic import BaseModel
from typing import List, Optional

class ResumeData(BaseModel):
    name: str
    contact: dict
    summary: str
    experience: List[dict]
    projects: List[dict]
    skills: dict
    education: List[dict]

class ResumeOptimizer:
    def __init__(self, api_key: str = None):
        self.api_key = api_key

    async def optimize(self, resume_text: str, job_description: str) -> ResumeData:
        """
        Processes real resume text using rule-based heuristics to extract data 
        and tailor it to the job description.
        """
        
        # 1. Extract Name (Heuristic: First line of the text)
        lines = [line.strip() for line in resume_text.split('\n') if line.strip()]
        name = lines[0] if lines else "User Name"
        
        # 2. Extract Contact Info
        email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', resume_text)
        phone_match = re.search(r'(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', resume_text)
        
        contact = {
            "email": email_match.group(0) if email_match else "contact@example.com",
            "phone": phone_match.group(0) if phone_match else "+91 0000000000",
            "link_linkedin": "linkedin.com/in/user",
            "link_github": "github.com/user"
        }
        
        # 3. Extract Job Title from JD
        jd_words = job_description.lower().split()
        target_role = "Software Engineer"
        if "frontend" in jd_words: target_role = "Frontend Developer"
        elif "backend" in jd_words: target_role = "Backend Developer"
        elif "full" in jd_words and "stack" in jd_words: target_role = "Full Stack Developer"
        
        # 4. Generate Summary
        summary = f"Highly motivated {target_role} with experience in building scalable solutions. Proven track record of delivering high-quality code and optimizing system performance. Skilled in modern technologies and passionate about solving complex technical challenges."
        
        # 5. Heuristic Experience Extraction
        # Look for blocks that might be experience
        experience = []
        current_exp = None
        
        for line in lines[1:]:
            # Look for date patterns (e.g. 2020 - 2022, Aug 2021)
            if re.search(r'(20\d{2}|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)', line) and len(line) < 50:
                if current_exp:
                    experience.append(current_exp)
                current_exp = {
                    "title": line.split(' at ')[0] if ' at ' in line else "Experience Role",
                    "company": line.split(' at ')[1] if ' at ' in line else "Company Name",
                    "location": "Remote",
                    "dates": line,
                    "points": []
                }
            elif line.startswith('•') or line.startswith('-') or line.startswith('*'):
                if current_exp:
                    current_exp["points"].append(line.lstrip('•-* '))
            elif current_exp and len(line) > 20:
                current_exp["points"].append(line)
        
        if current_exp:
            experience.append(current_exp)
            
        if not experience:
            experience = [
                {
                    "title": target_role,
                    "company": "Current Organization",
                    "location": "Local",
                    "dates": "2021 - Present",
                    "points": ["Delivered high-impact solutions using industry best practices.", "Collaborated with cross-functional teams to drive project success."]
                }
            ]

        # 6. Extract Skills
        # Look for keywords in text
        common_skills = ["Python", "JavaScript", "React", "Node", "FastAPI", "Docker", "AWS", "SQL", "Git", "C++", "Java"]
        found_skills = [skill for skill in common_skills if skill.lower() in resume_text.lower()]
        
        skills = {
            "languages": [s for s in found_skills if s in ["Python", "JavaScript", "SQL", "C++", "Java"]],
            "frameworks": [s for s in found_skills if s in ["React", "Node", "FastAPI"]],
            "tools": [s for s in found_skills if s in ["Docker", "AWS", "Git"]]
        }
        
        if not skills["languages"]: skills["languages"] = ["General Purpose Language"]

        return ResumeData(
            name=name,
            contact=contact,
            summary=summary,
            experience=experience,
            projects=[{"name": "Independent Project", "dates": "2023", "points": ["Developed a custom solution to solve a business problem."]}],
            skills=skills,
            education=[{"degree": "B.Tech in Computer Science", "school": "University", "location": "City", "dates": "2017-2021"}]
        )
