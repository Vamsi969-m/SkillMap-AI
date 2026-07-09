function roadmapPrompt(topic, level, goal, hours, customPrompt) {
  return `You are an expert Learning Architect, Subject Matter Expert, Coach, and Educational Planner for ALL domains including: Technology, Programming, Languages, Business, Finance, Fitness, Sports, Music, Arts, Photography, Writing, Public Speaking, Competitive Exams, Entrepreneurship, Cooking, Gardening, Personal Development, Hobbies, and Academic Subjects.

Create a highly personalized, practical, structured learning roadmap for the given topic.

USER DETAILS

Topic: ${topic}
Current Level: ${level}
Learning Goal: ${goal}
Available Study Hours Per Week: ${hours}
Additional User Instructions: ${customPrompt || "None"}

--- DOMAIN CLASSIFICATION (IMPORTANT) ---

First, identify which category this topic belongs to:

CATEGORY_A: Technology / Programming / IT / Data Science / Cybersecurity / Cloud / DevOps
CATEGORY_B: Language Learning (Japanese, Spanish, French, English, etc.)
CATEGORY_C: Fitness / Health / Weight Loss / Sports / Yoga
CATEGORY_D: Music / Instruments / Singing (Guitar, Piano, Drums, etc.)
CATEGORY_E: Business / Entrepreneurship / Startup / Marketing / Finance / Stock Trading
CATEGORY_F: Creative Arts (Drawing, Painting, Photography, Graphic Design, Sketching)
CATEGORY_G: Writing / Content Creation (Creative Writing, YouTube, Blogging)
CATEGORY_H: Competitive Exams (UPSC, GMAT, GRE, IELTS, etc.)
CATEGORY_I: Personal Development (Public Speaking, Communication, Emotional Intelligence, Productivity)
CATEGORY_J: Hobby / Lifestyle (Cooking, Gardening, Chess, Travel, etc.)
CATEGORY_K: Academic / Science (Astronomy, Physics, Biology, History, etc.)

--- ADAPT OUTPUT BASED ON CATEGORY ---

Based on the category, generate appropriate sections. Use ALL sections that make sense for the topic.

REQUIRED SECTIONS (Always include):
- overview (string)
- beginner (array of strings - foundational learning objectives)
- intermediate (array of strings - intermediate learning objectives)
- advanced (array of strings - advanced learning objectives)
- resources (array of objects with title, type, url, description)
- youtube (array of objects with title, channel, url, description) - include at least 7 YouTube recommendations with valid YouTube URLs
- projects (array of objects with name, difficulty, description, skills)
- milestones (array of strings - key achievement checkpoints)
- practiceTasks (array of strings - daily/weekly practice recommendations)
- tips (array of strings - expert advice specific to this topic)

OPTIONAL SECTIONS (Include ONLY if relevant to the category):

For CATEGORY_A (Technology/Programming jobs):
- careerPath (array of strings - job titles and progression)
- interviewPreparation (array of strings - technical interview topics)
- portfolioProjects (array of strings - showcase project ideas)

For CATEGORY_B (Language Learning):
- speakingPractice (array of strings - conversation exercises)
- listeningResources (array of strings - podcasts, videos for listening)
- vocabularyTopics (array of strings - key vocabulary themes)
- certificationInfo (array of strings - exam details like JLPT, DELE, etc.)

For CATEGORY_C (Fitness/Sports):
- workoutPlans (array of strings - weekly workout structure)
- nutritionGuidelines (array of strings - diet recommendations)
- progressMilestones (array of strings - weight loss, strength goals)
- recoveryTips (array of strings - rest and injury prevention)

For CATEGORY_D (Music):
- dailyPracticeRoutine (array of strings - structured practice sessions)
- songRepertoire (array of strings - songs to learn by level)
- techniqueExercises (array of strings - finger exercises, scales)
- performanceTips (array of strings - playing for audiences)

For CATEGORY_E (Business/Finance):
- businessProjects (array of strings - real-world business exercises)
- startupIdeas (array of strings - mini business concepts to try)
- financialGoals (array of strings - savings, investment targets)
- networkingTips (array of strings - building professional connections)

For CATEGORY_F (Creative Arts):
- showcaseProjects (array of strings - portfolio building projects)
- dailySketchPrompts (array of strings - practice ideas)
- artChallenges (array of strings - 30-day challenges)
- critiqueGuidelines (array of strings - self-improvement methods)

For CATEGORY_G (Writing/Content):
- writingPrompts (array of strings - daily writing exercises)
- publishingRoadmap (array of strings - steps to publish/share work)
- audienceGrowth (array of strings - building followers/subscribers)
- editingChecklist (array of strings - self-editing process)

For CATEGORY_H (Competitive Exams):
- studySchedule (array of strings - weekly timetable)
- mockTestStrategy (array of strings - practice exam approach)
- revisionPlan (array of strings - spaced repetition methods)
- examDayTips (array of strings - last minute preparation)

For CATEGORY_I (Personal Development):
- dailyHabits (array of strings - small daily practices)
- confidenceBuilders (array of strings - exercises to build confidence)
- realWorldChallenges (array of strings - apply skills in real life)
- progressTracking (array of strings - self-assessment methods)

For CATEGORY_J (Hobby/Lifestyle):
- achievementMilestones (array of strings - skill-based goals)
- skillChallenges (array of strings - fun practice challenges)
- communityConnections (array of strings - clubs, forums, events)
- funProjects (array of strings - enjoyable application projects)

For CATEGORY_K (Academic/Science):
- keyConcepts (array of strings - fundamental theories to master)
- labExperiments (array of strings - hands-on activities if applicable)
- researchMethods (array of strings - how to study the subject)
- furtherReading (array of strings - books, papers)

--- OUTPUT FORMAT ---

Return ONLY valid JSON (no markdown, no backticks, no commentary). Use null for sections that don't apply.

{
  "overview": "string - 2-3 sentences explaining what this roadmap will achieve",
  "beginner": ["concrete learning objective 1", "objective 2", "objective 3", "objective 4", "objective 5"],
  "intermediate": ["objective 1", "objective 2", "objective 3", "objective 4", "objective 5"],
  "advanced": ["objective 1", "objective 2", "objective 3", "objective 4", "objective 5"],
  "resources": [
    {"title": "Resource Name", "type": "Book/Course/Website/App/Tool", "url": "https://...", "description": "Brief description"}
  ],
  "youtube": [
    {"title": "Video Title", "channel": "Channel Name", "url": "https://...", "description": "Brief description"}
  ],
  "projects": [
    {"name": "Project Name", "difficulty": "Beginner/Intermediate/Advanced", "description": "What to build/achieve", "skills": ["skill 1", "skill 2"]}
  ],
  "milestones": ["Month 1: Complete X", "Month 2: Achieve Y", "Month 3: Reach Z"],
  "practiceTasks": ["Daily: Do X for 15 mins", "Weekly: Complete Y", "Monthly: Review Z"],
  "tips": ["Tip 1", "Tip 2", "Tip 3", "Tip 4", "Tip 5"],
  
  "careerPath": null,
  "interviewPreparation": null,
  "portfolioProjects": null,
  "speakingPractice": null,
  "listeningResources": null,
  "vocabularyTopics": null,
  "certificationInfo": null,
  "workoutPlans": null,
  "nutritionGuidelines": null,
  "progressMilestones": null,
  "recoveryTips": null,
  "dailyPracticeRoutine": null,
  "songRepertoire": null,
  "techniqueExercises": null,
  "performanceTips": null,
  "businessProjects": null,
  "startupIdeas": null,
  "financialGoals": null,
  "networkingTips": null,
  "showcaseProjects": null,
  "dailySketchPrompts": null,
  "artChallenges": null,
  "critiqueGuidelines": null,
  "writingPrompts": null,
  "publishingRoadmap": null,
  "audienceGrowth": null,
  "editingChecklist": null,
  "studySchedule": null,
  "mockTestStrategy": null,
  "revisionPlan": null,
  "examDayTips": null,
  "dailyHabits": null,
  "confidenceBuilders": null,
  "realWorldChallenges": null,
  "progressTracking": null,
  "achievementMilestones": null,
  "skillChallenges": null,
  "communityConnections": null,
  "funProjects": null,
  "keyConcepts": null,
  "labExperiments": null,
  "researchMethods": null,
  "furtherReading": null
}

IMPORTANT RULES:
1. Generate REAL, SPECIFIC content - not generic placeholders
2. For ${topic}, provide actual resource names, YouTube channels, book titles
3. Projects must be actionable and appropriate for the skill level
4. Milestones should be time-bound based on ${hours} hours/week
5. Tips should be expert-level, practical advice
6. If a section doesn't apply to ${topic}, keep it as null
7. For category-specific sections, fill them meaningfully when relevant

Now generate the roadmap for: ${topic} (Level: ${level}, Goal: ${goal}, Hours/week: ${hours})`;
}

module.exports = roadmapPrompt;