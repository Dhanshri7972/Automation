/// <reference types="cypress" />
import '../../support/commands';
import loginData from '../../fixtures/loginData.json';
import LessonPlanStructurePage from '../../pages/LessonPlanStructurePage';

describe('Lesson Plan Structure Test Suite', () => {

    beforeEach(() => {
        cy.login(loginData.login.username, loginData.login.password);
    });


    it("Tc_001 Verify navigation to Lesson Plan Structure page", () => {
         cy.origin(Cypress.env('LMS_URL'), () => {

            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
        })
    })
    it("Tc_002 verify that all elements in Lesson Plan Structure are displayed properly", () => {
         cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
            LessonPlanStructurePageObj.VisiblesearchBar();
            LessonPlanStructurePageObj.VisibleLessonPlanStructureTitle();
            LessonPlanStructurePageObj.VisibleCreateLessonPlanTemplateBtn();
            LessonPlanStructurePageObj.VisibleexportButton();
            LessonPlanStructurePageObj.Visibleinactiveicon();
            LessonPlanStructurePageObj.Visibleviewediticon();
            LessonPlanStructurePageObj.Visibledeleteicon();
        })
    })
    it("Tc_003 verify that when user click on '+ create lesson plan template' then user navigates to Create Lesson Plan Structure page",() => {
           cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickonCreateLPTBtn();
            cy.wait(2000);
            LessonPlanStructurePageObj.VisibleLessonPlanStructureTitle();
            LessonPlanStructurePageObj.VisibleSaveTemplateBtn();
            LessonPlanStructurePageObj.VisibleTemplateNameField();
            LessonPlanStructurePageObj.VisibleDescriptionField();
            LessonPlanStructurePageObj.VisibleMarkasGlobalTemplateBtn();
            LessonPlanStructurePageObj.VisibleSectionField();
 })
 })
 it("Tc_004 Verify that user can able successfully create lesson plan template ",() => {
       cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickonCreateLPTBtn();
            cy.wait(2000);
           LessonPlanStructurePageObj.enterTemplateNameField("templateNameA");
           LessonPlanStructurePageObj.enterDescriptionField("descriptionA");
          // LessonPlanStructurePageObj.enterSectionField("SectionNameA");
         LessonPlanStructurePageObj.DragDropTestbox();
          cy.wait(2000)
 })
 })
 it("Tc_005 Verify that user can able to search using template name/Description",() => {
      cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
            LessonPlanStructurePageObj.clicksearchBar();
})
})
it("Tc_006 Verfy that Action columns tooltips are displayed properly" , () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
            LessonPlanStructurePageObj.VerifyTooltips();
        })
})
it("Tc_007 Verify that when user click on Excel then Excel file downloaded successfully",() =>{
   cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
      LessonPlanStructurePageObj.clickonexportButton();
     cy.contains('span','Excel').click();
      const filePath = "cypress/downloads/LessonPlanStructure.xlsx";
     cy.log("Waiting for file download...");
     cy.readFile(filePath, { timeout: 15000 }) .should("exist").then(() => {
      cy.log("File downloaded successfully"); });
})
})
it("Tc_008 Verify that when user click on pdf then pdf file downloaded successfully",() =>{
  cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
      LessonPlanStructurePageObj.clickonexportButton();
      cy.contains('span','PDF').click();
      const filePath = "cypress/downloads/LessonPlanStructure.pdf";
     cy.log("Waiting for file download...");
     cy.readFile(filePath, { timeout: 15000 }) .should("exist").then(() => {
     cy.log("File downloaded successfully"); });
})
})
it("Tc_009 Verify that user can able to view/Edit Lesson Plan Structuer Successfully ",() => {
  cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickonViewEditicon();
            cy.wait(2000);
           LessonPlanStructurePageObj.enterDescriptionField("descriptionA_updated");
           LessonPlanStructurePageObj.clickonUpdateTemplate();
           cy.wait(2000);
})
})
it("Tc_010 Verify that user can able to delete template",() => {
     cy.origin(Cypress.env('LMS_URL'), () => {
            const LessonPlanStructurePage = Cypress.require("../../pages/LessonPlanStructurePage");
            const LessonPlanStructurePageObj = new LessonPlanStructurePage();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickOnSetupTab4();
            LessonPlanStructurePageObj.clickLessonPlanStructureTab();
            cy.wait(2000);
            LessonPlanStructurePageObj.clickdeleteicon();
            cy.wait(2000);
})
})
})
