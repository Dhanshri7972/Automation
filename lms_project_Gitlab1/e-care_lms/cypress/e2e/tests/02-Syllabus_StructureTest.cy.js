/// <reference types="cypress" />
import '../../support/commands';
import loginData from '../../fixtures/loginData.json';
import SyllabusStructurePage from '../../pages/SyllabusStructurePage';


describe('Syllabus Structure Test Suite', () => {

  beforeEach(() => {
    cy.login(loginData.login.username, loginData.login.password);
  });

  it("Tc_001 Verify that user can successfully navigates syllabus structure page", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.visiblesyllabusStructureTitle();
      SyllabusStructurepageObj.visibledelinkButton();
      SyllabusStructurepageObj.visibleaddNewSyllabusButton();
      SyllabusStructurepageObj.visibleexportButton();
      SyllabusStructurepageObj.visibleediticon();
      SyllabusStructurepageObj.visibleapplyicon();
      SyllabusStructurepageObj.visibledeleteicon();

    })
  })
  it("Tc_002 Verify search in Syllabus Structure work properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clicksearchBar();

    });
  });

  it("Tc_003 Verify that Create syllabus structure with valid data", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickAddNewSyllabusButton();
      const uniqueName = `Test_${Cypress._.random(10000, 99999)}`;
      SyllabusStructurepageObj.entersyllabusStructureName(uniqueName);
      SyllabusStructurepageObj.entermainlevelName("Algebra");
      SyllabusStructurepageObj.entersublevelName1("Linear_Equations");
      SyllabusStructurepageObj.entersublevelName2("Quadratic_Equations");
      SyllabusStructurepageObj.entersublevelName3("Polynomials");
      SyllabusStructurepageObj.clickSaveButton();
    })
  })
  it("Tc_004 Verify that Create syllabus structure with Main Level only", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickAddNewSyllabusButton();
      const uniqueName = `Test_${Cypress._.random(10000, 99999)}`;
      SyllabusStructurepageObj.entersyllabusStructureName(uniqueName);
      SyllabusStructurepageObj.entermainlevelName("Unit 1");
      SyllabusStructurepageObj.clickSaveButton();
    })
  })
  it("Tc_005 Validate Create Syllabus Structure popup UI elements", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickAddNewSyllabusButton();

      SyllabusStructurepageObj.visiblecreateSSPOpupTitle();
      SyllabusStructurepageObj.checkmainlevelplaceholders();
      SyllabusStructurepageObj.checksublevel1placeholders();
      SyllabusStructurepageObj.checksublevel2placeholders();
      SyllabusStructurepageObj.checksublevel3placeholders();
      SyllabusStructurepageObj.checktoggleBtnSSPopup();
      SyllabusStructurepageObj.checkSaveBtnSSPopup();
      SyllabusStructurepageObj.checkCancelBtnSSPopup();
    })
  })
  it("Tc_006 Verify that Create syllabus with all mandatory fields ON", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickAddNewSyllabusButton();
      const uniqueName = `Test_${Cypress._.random(10000, 99999)}`;
      SyllabusStructurepageObj.entersyllabusStructureName(uniqueName);
      SyllabusStructurepageObj.entermainlevelName("Unit1");
      SyllabusStructurepageObj.MandatoryFieldsON_sublevel1();
      SyllabusStructurepageObj.entersublevelName1("Section1");
      SyllabusStructurepageObj.MandatoryFieldsON_sublevel2();
      SyllabusStructurepageObj.entersublevelName2("Lesson1");
      SyllabusStructurepageObj.MandatoryFieldsON_sublevel3();
      SyllabusStructurepageObj.entersublevelName3("Topic1");
      SyllabusStructurepageObj.clickSaveButton();
    })
  })
  it("Tc_007 Verify that Validation for mandatory fields are displayed properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickAddNewSyllabusButton();
      SyllabusStructurepageObj.clickSaveButton();
      SyllabusStructurepageObj.checkSSMandatoryFieldsValidation();
      SyllabusStructurepageObj.checkMLMandatoryFieldValidation();
    })
  })
  it("Tc_008 Verify that Edit syllabus structure properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickoneditIcon();
      const uniqueName = `Test_${Cypress._.random(10000, 99999)}`;
      SyllabusStructurepageObj.entersyllabusStructureName(uniqueName);

      SyllabusStructurepageObj.entermainlevelName("Unit1_Updated");
      SyllabusStructurepageObj.entersublevelName1("Section1_Updated");
      SyllabusStructurepageObj.entersublevelName2("Chapter1_Updated");
      SyllabusStructurepageObj.entersublevelName3("Topic1_Updated");
      SyllabusStructurepageObj.clickonupdateButton();
    })
  })
  it.only("Tc_009 Verify that Apply syllabus structure properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickonapplyIcon();
      SyllabusStructurepageObj.enterInSearchapplyPopup(7);
      SyllabusStructurepageObj.validateRst_enterInSearchapplyPopup();
      SyllabusStructurepageObj.clickSaveapplyPopup();
    })
  })
      it("Tc_010 Verify that user can able to delink structure Successfully",() =>{
      cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickondelinkBtn();
      SyllabusStructurepageObj.enterInSearchdelinkPopup();
      SyllabusStructurepageObj.clickondelinkBtnonpopup();
 })
})
  it("Tc_011 Verify that Delete syllabus structure properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickDeleteIcon();
    })
 })
 it("Tc_012 Verify that When user click on Export button then PDF and Excel options are displayed",() =>{
  cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickonexportbutton();
      cy.contains('span','Excel').should('be.visible');
      cy.contains('span','PDF').should('be.visible');
  })
})
it("Tc_013 Verify that when user click on Excel then Excel file downloaded successfully",() =>{
   cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickonexportbutton();
      cy.contains('span','Excel').click();
      const filePath = "cypress/downloads/SyllabusStructure.xlsx";
     cy.readFile(filePath, { timeout: 15000 }) .should("exist").then(() => {
      cy.log("File downloaded successfully"); });
     })
    })
    it("Tc_014 Verify that when user click on PDF then PDF file downloaded successfully",() =>{
   cy.origin(Cypress.env('LMS_URL'), () => {
      const SyllabusStructurepage = Cypress.require('../../pages/SyllabusStructurePage');
      const SyllabusStructurepageObj = new SyllabusStructurepage();
      cy.wait(2000);
      SyllabusStructurepageObj.clickOnSetupTab3();
      SyllabusStructurepageObj.clickSyllabusStructureTab();
      SyllabusStructurepageObj.clickonexportbutton();
      cy.contains('span','PDF').click();
      const filePath = "cypress/downloads/SyllabusStructure.pdf";
     cy.readFile(filePath, { timeout: 15000 }) .should("exist").then(() => {
      cy.log("File downloaded successfully"); });
     })
    })
})