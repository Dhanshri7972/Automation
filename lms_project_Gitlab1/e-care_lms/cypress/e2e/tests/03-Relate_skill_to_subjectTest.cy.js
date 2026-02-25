/// <reference types="cypress" />
import '../../support/commands';
import loginData from '../../fixtures/loginData.json';
import RelateSkillToSubjectPage from '../../pages/RelateSkillToSubjectPage';

describe('Relate Skill To Subject Test Suite', () => {

  beforeEach(() => {
    cy.login(loginData.login.username, loginData.login.password);
  });


  it("Tc_001 Verify navigation to RelateSkills To Subject page", () => {

    cy.origin(Cypress.env('LMS_URL'), () => {

      const RelateSkillToSubjectPage = Cypress.require("../../pages/RelateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      RelateSkillToSubjectPageObj.visibilityassignedSkillsListTitle();
      RelateSkillToSubjectPageObj.visibilitysearchBar();
      RelateSkillToSubjectPageObj.visibilitygradesearchFilter();
      RelateSkillToSubjectPageObj.visibilitysubjectssearchFilter();
      RelateSkillToSubjectPageObj.visibilityexportButton();

    });
  });
  it("Tc_002 Verify search in RelateSkills To Subject work properly", () => {

    cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/RelateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      RelateSkillToSubjectPageObj.typeInsearchBar("English");
      cy.get("tr[role='row']").contains("ENGLISH").should("be.visible")
      RelateSkillToSubjectPageObj.typeInsearchBar("12");
      cy.get("tr[role='row']").contains("12").should("be.visible")
      RelateSkillToSubjectPageObj.typeInsearchBar("innovation");
      cy.get("tr[role='row']").contains("Innovation").should("be.visible")
    })
  })
  it("Tc_003 Verify Grade filter in RelateSkills To Subject work properly", () => {

    cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      RelateSkillToSubjectPageObj.selectGradeFilter();
      cy.contains('span','11').click();
      cy.get("tr[role='row']").contains("11").should("be.visible")

    })
  })

  it("Tc_004 Verify Subject filter in RelateSkills To Subject work properly", () => {

    cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      RelateSkillToSubjectPageObj.selectSubjectFilter();
      cy.contains('span','Mathematics').click();
      cy.get("tr[role='row']").contains("Mathematics").should("be.visible")
      cy.wait(2000);
    })
  })
  it("Tc_005 Verify that user can able to successfully Assign Skills to Subject in RelateSkills To Subject(using Subject wise)", () => {

    cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.NewassignSkills();
      RelateSkillToSubjectPageObj.clickOnSubjectDropdown();
      RelateSkillToSubjectPageObj.clickonSelectedSubject();
      RelateSkillToSubjectPageObj.selectGradeskill();
      RelateSkillToSubjectPageObj.selectSkills();
      RelateSkillToSubjectPageObj.clickOnSaveButton();
    })
  })
  it("Tc_006 Verify that Assign Skills to Subject in RelateSkills To Subject(using Grade wise)", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.NewassignSkills();
      RelateSkillToSubjectPageObj.selectGradewise();
      RelateSkillToSubjectPageObj.clickOnGradedropdown();
      RelateSkillToSubjectPageObj.selectgrade2();
      RelateSkillToSubjectPageObj.selectsubject2();
      RelateSkillToSubjectPageObj.clickcategorydropdown();
      RelateSkillToSubjectPageObj.selectcategory();
      RelateSkillToSubjectPageObj.clicktypedropdown();
      RelateSkillToSubjectPageObj.selecttype();
      RelateSkillToSubjectPageObj.selectskill2();
      RelateSkillToSubjectPageObj.clickOnSaveButton();
    })
  })

  it("Tc_007 Edit assigned Skills to Subject in RelateSkills To Subject", () => {
     cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      cy.wait(2000);
      cy.get("input[placeholder='Search...']").type("7");
      RelateSkillToSubjectPageObj.clickediticon();
      RelateSkillToSubjectPageObj.selectskill2();
      RelateSkillToSubjectPageObj.clickOnSaveButton();
 })
})
 it("Tc_008 verify that user can able to delete assigned skills to subject and grades",() => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.selectGradeFilter();
      cy.contains('span','11').click();
      RelateSkillToSubjectPageObj.selectSubjectFilter();
      cy.contains('span','CHEMISTRY').click();
      RelateSkillToSubjectPageObj.clickdeleteicon();
})
  })
  it("Tc_009 Verify that When user click on Export button then PDF and Excel options are displayed",() =>{
cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickonexportButton();
      cy.contains('span','Excel').should('be.visible');
      cy.contains('span','PDF').should('be.visible');
 })
})
it("Tc_010 Verify that when user click on Excel then Excel file downloaded successfully",() =>{
  cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickonexportButton();
      cy.contains('span','Excel').click();
      const filePath = "cypress/downloads/AssignedSkillsList.xlsx";
     cy.log("Waiting for file download...");
     cy.readFile(filePath, { timeout: 15000 }) .should("exist").then(() => {
      cy.log("File downloaded successfully"); });
})
})
it("Tc_011 Verify that when user click on pdf then pdf file downloaded successfully",() =>{
  cy.origin(Cypress.env('LMS_URL'), () => {
      const RelateSkillToSubjectsPage = Cypress.require("../../pages/relateSkillToSubjectPage");
      const RelateSkillToSubjectPageObj = new RelateSkillToSubjectsPage();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickOnSetupTab2();
      RelateSkillToSubjectPageObj.clickRelateSkillToSubjectsTab();
      cy.wait(2000);
      RelateSkillToSubjectPageObj.clickonexportButton();
      cy.contains('span','PDF').click();
      const filePath = "cypress/downloads/AssignedSkillsList.pdf";
     cy.log("Waiting for file download...");
     cy.readFile(filePath, { timeout: 15000 }) .should("exist").then(() => {
      cy.log("File downloaded successfully"); });
})
})
})