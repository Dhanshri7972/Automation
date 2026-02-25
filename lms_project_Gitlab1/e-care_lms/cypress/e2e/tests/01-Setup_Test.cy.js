
/// <reference types="cypress" />
import '../../support/commands';
import loginData from '../../fixtures/loginData.json';
import SetupPage from '../../pages/SetupPage1';

describe('LMS Dashboard Test Suite', () => {

  beforeEach(() => {
    cy.login(loginData.login.username, loginData.login.password);
  });

  it("Tc_001 Verify that When user click on Setup then all sub-features are Syllabus Structure,Relate Skill to Subject,Lesson Plan Structure and Activity setup are displayed Properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SetupPage1 = Cypress.require('../../pages/SetupPage1');
      const SetupPageObj = new SetupPage1();

      SetupPageObj.clickSetupTab1();
      SetupPageObj.visibleSyllabusStructureTab();
      SetupPageObj.visibleRelateSkillToSubjectsTab();
      SetupPageObj.visibleLessonPlanStructureTab();
      SetupPageObj.visibleActivitySetupTab();

    });
  });
});

