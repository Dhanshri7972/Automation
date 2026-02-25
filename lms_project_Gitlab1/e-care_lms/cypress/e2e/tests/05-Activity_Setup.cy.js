/// <reference types="cypress" />
import '../../support/commands';
import loginData from '../../fixtures/loginData.json';
import ActivitySetupPage from '../../pages/ActivitySetupPage';

describe('Activity Setup Test Suite', () => {

  beforeEach(() => {
    cy.login(loginData.login.username, loginData.login.password);
  });


  it("Tc_001 Verify navigation to Activity Setup page", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
    })
  })
  it("Tc_002 verify that all elements in Activity Setup are displayed properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.VisibleActivitySetupTitle();
      ActivitySetupPageObj.VisibleSelectSourcebtn();
      ActivitySetupPageObj.VisibleEnterManually();
      ActivitySetupPageObj.VisibleSelectFromMaster();
      ActivitySetupPageObj.VisibleApplyMapping();
      ActivitySetupPageObj.VisibleNextBtn();
      ActivitySetupPageObj.VisibleDefineActivityformfields();
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.VisibleDefineActivityFormFields();
      ActivitySetupPageObj.VisibleSaveBtn();
      ActivitySetupPageObj.VisibleBackBtn();
      ActivitySetupPageObj.VisiblePreview();
    })
  })
  it("Tc_003 Verfi that as per toggle Show / Mandatory switches and reflect in preview for Activity Name field", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.ActivityNamefield();
    })
  })
  it("Tc_004 Verify that as per toggle Show switches and reflect in preview for Description,Resources and Evidence Collection fields", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.Descriptionfield();
      ActivitySetupPageObj.Resourcesfield();
      ActivitySetupPageObj.EvidenceCollectionfield();
    })
  })
  it("Tc_005 Verify that as per toggle Mandatory switches and reflect in preview for Description,Resources and Evidence Collection fields", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.Descriptionfield1();
      ActivitySetupPageObj.Resourcesfield1();
      ActivitySetupPageObj.EvidenceCollectionfield1();
    })
  })
  it("Tc_006 Verify that When user not edit any field and click on save button then user get validation 'No changes detected to save'", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.clickSaveBtn()
      cy.contains('No changes detected to save.').should('be.visible');
    })
  })
  it("Tc_007 Verify that user can able to change (Enable/disable) Description field and Save properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.savewithout_Descriptionshow();
      ActivitySetupPageObj.clickSaveBtn();
      cy.contains('Updated successfully.').should('be.visible');
      cy.wait(2000)
      cy.get('.mdc-switch.mdc-switch--unselected').eq(0).click();
      cy.get('.mdc-switch.mdc-switch--unselected').eq(0).click();
      ActivitySetupPageObj.clickSaveBtn();
    })
  })
  it("Tc_008 Verify that user can able to change (Enable/disable) Resources field and Save properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.savewithout_Resourcesshow();
      ActivitySetupPageObj.clickSaveBtn();
      cy.contains('Updated successfully.').should('be.visible');
      cy.wait(2000)
      cy.get('.mdc-switch.mdc-switch--unselected').eq(0).click();
      cy.get('.mdc-switch.mdc-switch--unselected').eq(0).click();
      ActivitySetupPageObj.clickSaveBtn();
    })
  })
  it("Tc_009 Verify that user can able to change (Enable/disable) Evidence Collection field and Save properly", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.savewithout_EvidenceCollectionshow();
      ActivitySetupPageObj.clickSaveBtn();
      cy.contains('Updated successfully.').should('be.visible');
      cy.wait(2000)
      cy.get('.mdc-switch.mdc-switch--unselected').eq(0).click();
      ActivitySetupPageObj.clickSaveBtn();
    })
  })
  it("Tc_010 Verify that when user click on Back button then user navigates to Select Source page", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickDefineActivityformfields();
      ActivitySetupPageObj.clickonBackBtn();
      ActivitySetupPageObj.VisibleSelectSourcebtn();

    })
  })
  it("Tc_011 Verify that when user click on Next button then user navigates to Define Activity Form fields page ", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickonNextBtn();
      ActivitySetupPageObj.VisibleDefineActivityformfields();
    })
  })
  it("Tc_012 Verify that user can able to select or deselect subject from grade successully(Select Enter Manually)", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.selectdeselectSubject_EnterManually();
      cy.contains('Activity source mapping applied successfully.').should('be.visible');
      ActivitySetupPageObj.clickonSelectFromMaster();
      cy.wait(2000);
      cy.get('.mat-mdc-checkbox.mat-accent.ng-untouched.ng-pristine.mdc-checkbox--disabled.mat-mdc-checkbox-disabled').eq(2).should('be.visible');
      ActivitySetupPageObj.clickonEnterManually();
      ActivitySetupPageObj.selectdeselectSubject_EnterManually();
      cy.contains('Activity source mapping applied successfully.').should('be.visible');
    })
  })
  it("Tc_013 Verify that user can able to select or deselect subject from grade successully(Select From Master)", () => {
    cy.origin(Cypress.env('LMS_URL'), () => {
      const ActivitySetupPage = Cypress.require("../../pages/ActivitySetupPage");
      const ActivitySetupPageObj = new ActivitySetupPage();
      cy.wait(2000);
      ActivitySetupPageObj.clickOnSetupTab5();
      ActivitySetupPageObj.clickActivitySetupTab();
      cy.wait(2000);
      ActivitySetupPageObj.clickonSelectFromMaster();
      ActivitySetupPageObj.selectdeselectSubject_SelectFromMaster();
      cy.contains('Activity source mapping applied successfully.').should('be.visible');
      ActivitySetupPageObj.clickonEnterManually();
      cy.wait(2000);
      cy.get('.mat-mdc-checkbox.mat-accent.ng-untouched.ng-pristine.mdc-checkbox--disabled.mat-mdc-checkbox-disabled').eq(0).should('be.visible');
      ActivitySetupPageObj.clickonSelectFromMaster();
      ActivitySetupPageObj.selectdeselectSubject_SelectFromMaster();
      cy.contains('Activity source mapping applied successfully.').should('be.visible');

    })
  })
})