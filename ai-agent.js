/* ============================================================
   ai-agent.js — Gemini-powered AI Resume Agent
   ============================================================ */

class ResumeAIAgent {
  constructor() {
    this.apiKey = localStorage.getItem('gemini_api_key') || '';
    this.models = ['gemini-1.5-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-flash-8b'];
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
    this.isLoading = false;
  }

  setApiKey(key) {
    this.apiKey = key.trim();
    localStorage.setItem('gemini_api_key', this.apiKey);
  }

  hasKey() {
    return this.apiKey && this.apiKey.length > 10;
  }

  async callGemini(prompt) {
    if (!this.hasKey()) {
      throw new Error('Please enter your Gemini API key in the AI settings to use AI features.');
    }

    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      }
    };

    let lastError = null;
    for (const model of this.models) {
      try {
        const url = `${this.baseUrl}/${model}:generateContent?key=${this.apiKey}`;
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          const msg = err?.error?.message || `API error ${res.status}`;
          // If quota exceeded, try next model
          if (msg.includes('quota') || msg.includes('RESOURCE_EXHAUSTED') || res.status === 429) {
            lastError = new Error(`Quota exceeded on ${model}. Trying next model...`);
            continue;
          }
          throw new Error(msg);
        }

        const json = await res.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error('Empty response from AI');
        console.log(`✅ AI response from: ${model}`);
        return text.trim();
      } catch (err) {
        if (err.message.includes('Quota exceeded') || err.message.includes('quota') || err.message.includes('RESOURCE_EXHAUSTED')) {
          lastError = err;
          continue; // try next model
        }
        throw err; // non-quota error, rethrow
      }
    }

    // All models exhausted
    throw new Error(
      'All models have exceeded their free quota. Please:\n' +
      '1. Enable billing at console.cloud.google.com, OR\n' +
      '2. Wait a minute and try again (free tier resets per minute)'
    );
  }

  // ── 1. Generate Professional Summary ──────────────────────
  async generateSummary({ role, years, industry, skills, tone }) {
    const skillStr = Array.isArray(skills) ? skills.join(', ') : (skills || '');
    const prompt = `Write a professional ATS-optimized resume summary for the following person.

Role: ${role || 'Software Engineer'}
Years of Experience: ${years || '3'}
Industry: ${industry || 'Technology'}
Key Skills: ${skillStr || 'not specified'}
Tone: ${tone || 'professional'}

Requirements:
- Exactly 3 sentences
- Start with a strong adjective or noun phrase (do NOT start with "I")
- Include quantified achievements or impact where possible
- Use active voice and action-oriented language
- Include relevant industry keywords for ATS parsing
- Be specific and avoid generic filler phrases

Output ONLY the summary text, nothing else. No quotes, no labels, no explanations.`;

    return await this.callGemini(prompt);
  }

  // ── 2. Build Full Resume Content ──────────────────────────
  async buildFullResume({ firstName, lastName, role, level, industry, targetCompany }) {
    const prompt = `Generate complete resume content as a JSON object for:

Name: ${firstName || 'Alex'} ${lastName || 'Johnson'}
Target Role: ${role || 'Software Engineer'}
Experience Level: ${level || 'Mid-level (3-5 years)'}
Industry: ${industry || 'Technology'}
${targetCompany ? `Target Company Style: ${targetCompany}` : ''}

Generate realistic, ATS-optimized content. Return ONLY valid JSON with this exact structure:
{
  "title": "job title string",
  "summary": "3-sentence professional summary",
  "experience": [
    {
      "role": "job title",
      "company": "company name",  
      "start": "YYYY-MM",
      "end": "YYYY-MM or Present",
      "bullets": ["achievement 1", "achievement 2", "achievement 3", "achievement 4"]
    }
  ],
  "education": [
    {
      "degree": "degree name",
      "field": "field of study",
      "institution": "university name",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM",
      "gpa": "3.8"
    }
  ],
  "techSkills": ["skill1", "skill2", "skill3"],
  "softSkills": ["skill1", "skill2"],
  "certifications": [
    {"name": "cert name", "issuer": "org", "year": "YYYY"}
  ],
  "projects": [
    {
      "name": "project name",
      "tech": "tech stack",
      "url": "github url",
      "desc": "2 sentence description with impact"
    }
  ]
}

Include 2 experience entries, 1 education entry, 10-15 tech skills, 3 soft skills, 2 certifications, 1 project.
Make bullets quantified with metrics (%, numbers, $). Return ONLY the JSON object.`;

    const text = await this.callGemini(prompt);
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('AI returned invalid format. Please try again.');
    return JSON.parse(jsonMatch[0]);
  }

  // ── 3. Improve Existing Summary ──────────────────────────
  async improveSummary(currentSummary, role) {
    if (!currentSummary || currentSummary.length < 20) {
      throw new Error('Please write a summary first, then use AI to improve it.');
    }
    const prompt = `Improve this resume summary to be more impactful, ATS-optimized, and compelling.

Current summary:
"${currentSummary}"

${role ? `Target role: ${role}` : ''}

Requirements:
- Keep similar length (2-4 sentences)
- Add stronger action verbs
- Include more specific, quantified achievements
- Improve ATS keyword density
- Make it more compelling and results-focused
- Do NOT start with "I"

Output ONLY the improved summary text. No quotes, no explanations, no labels.`;

    return await this.callGemini(prompt);
  }

  // ── 4. Generate Job Bullets ──────────────────────────────
  async generateBullets({ role, company, responsibilities, yearsInRole }) {
    const prompt = `Write 4 strong, ATS-optimized resume bullet points for this position:

Job Title: ${role || 'Software Engineer'}
Company: ${company || 'Tech Company'}
${responsibilities ? `Responsibilities/Context: ${responsibilities}` : ''}
${yearsInRole ? `Time in role: ${yearsInRole}` : ''}

Requirements:
- Start each bullet with a strong action verb (Led, Built, Developed, Architected, etc.)
- Include quantified metrics (%, numbers, time saved, revenue impact)
- Focus on achievements, not just duties
- Be specific and ATS-friendly
- Each bullet: 1 sentence, under 25 words

Output ONLY the 4 bullet points, one per line, no dashes or numbers, no extra text.`;

    const text = await this.callGemini(prompt);
    return text.split('\n').map(b => b.replace(/^[-•*\d.)\s]+/, '').trim()).filter(b => b.length > 5).slice(0, 4);
  }

  // ── 5. Job Description Analyzer ─────────────────────────
  async analyzeJobDescription(jobDesc) {
    if (!jobDesc || jobDesc.length < 50) {
      throw new Error('Please paste a job description (at least 50 characters).');
    }
    const prompt = `Analyze this job description and extract key ATS keywords and skills the resume should contain.

Job Description:
"${jobDesc.substring(0, 2000)}"

Return ONLY a JSON object with this structure:
{
  "technicalSkills": ["skill1", "skill2", ...],
  "softSkills": ["skill1", "skill2", ...],
  "keywords": ["keyword1", "keyword2", ...],
  "matchScore": 0-100,
  "missingFromResume": ["suggestion1", "suggestion2", ...]
}

List max 12 technical skills, 5 soft skills, 8 keywords. Return ONLY the JSON.`;

    const text = await this.callGemini(prompt);
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Could not parse job analysis. Try again.');
    return JSON.parse(jsonMatch[0]);
  }
}

// Initialize global AI agent
window.aiAgent = new ResumeAIAgent();
console.log('🤖 AI Agent initialized');
