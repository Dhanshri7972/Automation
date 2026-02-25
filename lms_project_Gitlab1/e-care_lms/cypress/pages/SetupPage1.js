class SetupPage1 {
    
    weblocators = {

        setupTab1: '#mat-expansion-panel-header-0',
        syllabusStructureTab: "[href='/setup/syllabus_structure']",
        relateSkillToSubjectsTab: "a[href='/setup/subjects_skills']",
        lessonPlanStructureTab: "a[href='/setup/lesson_plan_structure']",
        activitySetupTab: "a[href='/setup/activity']",
    
    }

     clickSetupTab1() {
         cy.get(this.weblocators.setupTab1).contains('Setup').click();
     }
     visibleSyllabusStructureTab() {
            cy.get(this.weblocators.syllabusStructureTab).contains('Syllabus Structure').should('be.visible');
        }
        visibleRelateSkillToSubjectsTab() {
            cy.get(this.weblocators.relateSkillToSubjectsTab).contains('Relate Skills to Subject ').should('be.visible');
        }
        visibleLessonPlanStructureTab() {
           cy.get(this.weblocators.lessonPlanStructureTab).contains('Lesson Plan Structure').should('be.visible');
        }
        visibleActivitySetupTab() {
           cy.get(this.weblocators.activitySetupTab).contains('Activity Setup').should('be.visible');
        }
}
export default SetupPage1;