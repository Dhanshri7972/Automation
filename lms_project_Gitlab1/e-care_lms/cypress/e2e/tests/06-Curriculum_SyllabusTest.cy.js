/// <reference types="cypress" />
import '../../support/commands';
import loginData from '../../fixtures/loginData.json';
import CurriculumSyllabusPage from'../../pages/CurriculumSyllabusPage';

describe('Curriculum-Syllabus Test Suite', () => {

  beforeEach(() => {
    cy.login(loginData.login.username, loginData.login.password);
  });


  it("Tc_001 Verify that when user click on syllabus tab then user navigates to syllabus page successfully", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
    })
})
 it("Tc_002 verify that all elements in Syllabus page are displayed properly", () => {
     cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.VisibleSyllabusTitle();
      CurriculumSyllabusPageObj.VisibleCreateSyllabusBtn();
      CurriculumSyllabusPageObj.VisibleExportBtn();
      CurriculumSyllabusPageObj.VisibleSearchBar();
 })
})
it("Tc_003 Verify that When user click on '+create Syllabus' then user navigates to Syllabus page",() => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.clickonCreateSyllabusBtn();
      cy.contains('Syllabus Information').should('be.visible');
      cy.contains('Important Links').should('be.visible');
})
})
it("Tc_004 Verify that all elements in Create Syllabus page are displayed properly",() => {
   cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.clickonCreateSyllabusBtn();
      CurriculumSyllabusPageObj.VisibleSyllabusListBtn();
      CurriculumSyllabusPageObj.VisibleSyllabus2024_25();
      CurriculumSyllabusPageObj.VisibleSyllabus2025_26();
      CurriculumSyllabusPageObj.VisibleTitleField();
      CurriculumSyllabusPageObj.VisibleClassField();
      CurriculumSyllabusPageObj.VisibleSubjectField();
      CurriculumSyllabusPageObj.VisibleGradeWiseBtn();
      CurriculumSyllabusPageObj.VisibleSectionWise();
      CurriculumSyllabusPageObj.clickonSectionWise();
      CurriculumSyllabusPageObj.VisibleSave();
      CurriculumSyllabusPageObj.VisibleSection();
})
})
it("Tc_005 Verify that user can able to create Syllabus successfully(using Grade wise)",() => {
  cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.clickonCreateSyllabusBtn();
      CurriculumSyllabusPageObj.enterTitleField('Syllabus_7');
      CurriculumSyllabusPageObj.selectClassField();
      CurriculumSyllabusPageObj.selectSubjectField();
      CurriculumSyllabusPageObj.clickonAddEnglish1();
      CurriculumSyllabusPageObj.enterTopic1('topic1');
      CurriculumSyllabusPageObj.clickonSave();
})
})
it("Tc_006 Verify that user can able to create Syllabus successfully(using Section wise)",() => {
cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.clickonCreateSyllabusBtn();
      CurriculumSyllabusPageObj.clickonSectionWise();
      CurriculumSyllabusPageObj.enterTitleField('Syllabus_7');
      CurriculumSyllabusPageObj.selectClassField();
      CurriculumSyllabusPageObj.selectsectionA();
     CurriculumSyllabusPageObj.selectSubjectField();
      CurriculumSyllabusPageObj.clickonAddEnglish1();
    CurriculumSyllabusPageObj.enterTopic1('topic1');
     CurriculumSyllabusPageObj.clickonSave();
     cy.wait(2000);
})
})
it("Tc_007 Verify that user can able to add unit in syllabus successfully",() => {
cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.clickonCreateSyllabusBtn();
      CurriculumSyllabusPageObj.enterTitleField('Syllabus_8');
      CurriculumSyllabusPageObj.selectClassField();
      CurriculumSyllabusPageObj.selectSubjectField();
      CurriculumSyllabusPageObj.clickonAddEnglish1();
      CurriculumSyllabusPageObj.enterTopic1('topic1');
      CurriculumSyllabusPageObj.clickonAddunit();
      CurriculumSyllabusPageObj.clickonAddEnglish2();
      CurriculumSyllabusPageObj.enterTopic2('topic2');
      CurriculumSyllabusPageObj.clickonSave(); 
})
})
it("Tc_008 Verify that user can able to remove unit syllabus successfully",() => {
cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.clickonCreateSyllabusBtn();
      CurriculumSyllabusPageObj.enterTitleField('Syllabus_8');
      CurriculumSyllabusPageObj.selectClassField();
      CurriculumSyllabusPageObj.selectSubjectField();
      CurriculumSyllabusPageObj.clickonAddEnglish1();
      CurriculumSyllabusPageObj.enterTopic1('topic1');
      CurriculumSyllabusPageObj.clickonAddunit();
      CurriculumSyllabusPageObj.clickonAddEnglish2();
      CurriculumSyllabusPageObj.enterTopic2('topic2');
      CurriculumSyllabusPageObj.clickonAddunit2();
      CurriculumSyllabusPageObj.clickonAddEnglish3();
      CurriculumSyllabusPageObj.clickonupwardarrow();
      CurriculumSyllabusPageObj.clickonRemoveunit();
       })
})
it("Tc_009 Verify that user can able to View or Edit syllabus ",() => {
  cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.enterserchBar("Syllabus_7");
      CurriculumSyllabusPageObj.clickonViewEditicon();
      CurriculumSyllabusPageObj.clickonKebabMenu();
      CurriculumSyllabusPageObj.clickonEdit();
      CurriculumSyllabusPageObj.updateTitleField('Title_updated');
      CurriculumSyllabusPageObj.clickonUpdateBtn();
  })
})
it("Tc_010 Verify that user can able to delete syllabus successfully",() => {
cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.enterserchBar("Title_updated");
      CurriculumSyllabusPageObj.clickondeleteicon();
})
})
it("Tc_011 Verify that user can able to Publish and draft syllabus successfully",() => {
cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.enterserchBar("Syllabus_8");
      CurriculumSyllabusPageObj.clickonPublishicon();
      cy.wait(1000);
      CurriculumSyllabusPageObj.clickonunpublishicon();
      cy.wait(1000);
      CurriculumSyllabusPageObj.enterserchBar("Syllabus_8");
      CurriculumSyllabusPageObj.clickondeleteicon();
})
})
it("Tc_012 Verify that When user click on import link then user navigates to that link",() => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const CurriculumSyllabusPage = Cypress.require("../../pages/CurriculumSyllabusPage");
      const CurriculumSyllabusPageObj = new CurriculumSyllabusPage();
      cy.wait(2000);
      CurriculumSyllabusPageObj.clickonCurriculumTab();
      CurriculumSyllabusPageObj.clickonSyllabusTab();
      CurriculumSyllabusPageObj.clickonCreateSyllabusBtn();
      CurriculumSyllabusPageObj.clickonSyllabus2024_25();
     cy.url().should('include','https://cbseacademic.nic.in/curriculum_2025.html');
     cy.go('back')
     CurriculumSyllabusPageObj.clickonSyllabus2025_26();
     cy.url().should('include','https://cbseacademic.nic.in/curriculum_2026.html');
     cy.wait(2000);

}) 
})
})
