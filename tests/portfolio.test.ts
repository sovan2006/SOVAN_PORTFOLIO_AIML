import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { projectsData } from "../src/data/projectsData";
import { skillsData } from "../src/data/skillsData";
import { experienceData } from "../src/data/experienceData";
import { educationData, certificationsData } from "../src/data/certificationsData";
import { sanitizeInput } from "../src/lib/utils";

describe("Sovan Barik Portfolio Data Integrity", () => {
  it("TC-001: should contain all 9 verified candidate projects", () => {
    expect(projectsData.length).toBe(9);

    const projectIds = projectsData.map((p) => p.id);
    expect(projectIds).toContain("plant-disease-detection");
    expect(projectIds).toContain("ai-knowledge-assistant-rag");
    expect(projectIds).toContain("sonar-rock-vs-mine-prediction");
    expect(projectIds).toContain("credit-card-fraud-detection");
    expect(projectIds).toContain("yolo-agricultural-detection");
    expect(projectIds).toContain("ai-interview-platform");
    expect(projectIds).toContain("bharat-translate-ai");
    expect(projectIds).toContain("ai-text-summarizer");
    expect(projectIds).toContain("loan-approval-prediction");
  });

  it("TC-002: each project should have all required architectural fields and authentic GitHub link", () => {
    for (const project of projectsData) {
      expect(project.title).toBeTruthy();
      expect(project.tagline).toBeTruthy();
      expect(project.description.length).toBeGreaterThan(20);
      expect(project.problem.length).toBeGreaterThan(15);
      expect(project.solution.length).toBeGreaterThan(15);
      expect(project.architecture.length).toBeGreaterThan(10);
      expect(project.keyFeatures.length).toBeGreaterThanOrEqual(3);
      expect(project.tags.length).toBeGreaterThanOrEqual(3);
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/sovan2006\//);
    }
  });

  it("TC-003: skills data should cover all 6 distinct engineering domains", () => {
    expect(skillsData.length).toBe(6);
    const categoryIds = skillsData.map((s) => s.id);
    expect(categoryIds).toContain("ai-ml");
    expect(categoryIds).toContain("deep-learning-vision");
    expect(categoryIds).toContain("nlp-rag");
    expect(categoryIds).toContain("fullstack-backend");
    expect(categoryIds).toContain("databases");
    expect(categoryIds).toContain("devops-tools");

    const totalSkills = skillsData.reduce((acc, s) => acc + s.skills.length, 0);
    expect(totalSkills).toBeGreaterThan(35);
  });

  it("TC-004: experience and education items should have valid structures", () => {
    expect(experienceData.length).toBeGreaterThanOrEqual(2);
    for (const exp of experienceData) {
      expect(exp.role).toBeTruthy();
      expect(exp.company).toBeTruthy();
      expect(exp.description.length).toBeGreaterThanOrEqual(3);
      expect(exp.technologies.length).toBeGreaterThanOrEqual(4);
    }

    expect(educationData.length).toBeGreaterThanOrEqual(1);
    expect(certificationsData.length).toBeGreaterThanOrEqual(4);
  });

  it("TC-005: sanitizeInput utility should strip HTML tags and trim whitespace", () => {
    const malicious = "  <script>alert('xss')</script>Hello <b>World</b>!   ";
    const clean = sanitizeInput(malicious);
    expect(clean).toBe("alert('xss')Hello World!");
    expect(clean).not.toContain("<script>");
    expect(clean).not.toContain("<b>");
  });

  it("TC-006: each project must have a distinct, verified visual image asset and descriptive alt text", () => {
    const seenImages = new Set<string>();
    for (const project of projectsData) {
      expect(project.imageUrl).toBeTruthy();
      expect(project.imageAlt).toBeTruthy();
      expect(project.imageAlt!.length).toBeGreaterThan(15);
      expect(seenImages.has(project.imageUrl!)).toBe(false);
      seenImages.add(project.imageUrl!);

      // Assert physical file exists in public/
      const diskPath = path.join(process.cwd(), "public", project.imageUrl!.replace(/^\//, ""));
      expect(fs.existsSync(diskPath)).toBe(true);
    }
    expect(seenImages.size).toBe(9);
  });
});
