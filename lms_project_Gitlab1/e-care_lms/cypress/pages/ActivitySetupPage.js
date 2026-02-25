class ActivitySetupPage {
    
    weblocators = {
        setupTab5: '#mat-expansion-panel-header-0',
        activitySetupTab: "a[href='/setup/activity']",

         SelectSource:'Select Source',
         EnterManually: 'Enter Manually',
         SelectFromMaster: 'Select From Master',
         ApplyMapping: 'Apply Mapping',
         NextBtn: 'Next',
        
        DefineActivityformfields: 'Define Activity form fields',
        SaveBtn: 'Save',
        BackBtn: 'Back',

        DescriptionshowToggle: '#mat-mdc-slide-toggle-2-button',
        DescriptionmandatoryToggle: '#mat-mdc-slide-toggle-3',
        asterisk: 'span.text-danger',
        displayedPreview: ".main-label.d-block.lh-1",

        ResourcesshowToggle: '#mat-mdc-slide-toggle-4-button',
        ResourcesmandatoryToggle: '#mat-mdc-slide-toggle-5',

        EvidenceCollectionshowToggle: '#mat-mdc-slide-toggle-6-button',
        EvidenceCollectionmandatoryToggle: '#mat-mdc-slide-toggle-7',      
        
 }
 clickOnSetupTab5() {
        cy.get(this.weblocators.setupTab5).contains('Setup').click();
    }
clickActivitySetupTab() {
        cy.get(this.weblocators.activitySetupTab).click();
    }
VisibleActivitySetupTitle() {
        cy.contains('h5','Activity Setup').should('be.visible');
    }
VisibleSelectSourcebtn() {
    cy.contains(this.weblocators.SelectSource).should('be.visible');
}
VisibleEnterManually() {
    cy.contains(this.weblocators.EnterManually).should('be.visible');
}
VisibleSelectFromMaster() {
    cy.contains(this.weblocators.SelectFromMaster).should('be.visible');
}
VisibleApplyMapping() {
    cy.contains(this.weblocators.ApplyMapping).should('be.visible');
}
VisibleNextBtn() {
    cy.contains(this.weblocators.NextBtn).should('be.visible');
}
VisibleDefineActivityformfields() {
    cy.contains(this.weblocators.DefineActivityformfields).should('be.visible');
}
clickDefineActivityformfields() {
    cy.contains(this.weblocators.DefineActivityformfields).click()
}
VisibleSaveBtn() {
    cy.contains(this.weblocators.SaveBtn).should('be.visible');
}
VisibleBackBtn() {
    cy.contains(this.weblocators.BackBtn).should('be.visible');
}
VisibleDefineActivityFormFields() {
    cy.contains('Define Activity Form Fields').should('be.visible');
}
VisiblePreview() {
    cy.contains('Preview').should('be.visible');
}
ActivityNamefield() {
    cy.get("button[name='isVisible_1']").should('be.visible');
    cy.get("button[name='isRequired_1']").should('be.visible');
    cy.get("[class='main-label d-block lh-1']").contains('Activity Name').should('be.visible');
    cy.get("span.text-danger").eq(0).should('be.visible');
}
Descriptionfield() {
    cy.get(this.weblocators.DescriptionshowToggle).should('be.visible');
    cy.get(this.weblocators.displayedPreview).contains('Description').should('be.visible');
    cy.get(this.weblocators.DescriptionshowToggle).should('be.visible').click();
    cy.get(this.weblocators.displayedPreview).contains('Description').should('not.exist');
    cy.get(this.weblocators.DescriptionshowToggle).should('be.visible').click();
}
Descriptionfield1() {
    cy.get(this.weblocators.DescriptionmandatoryToggle).should('be.visible');
    cy.get(this.weblocators.asterisk).eq(1).should('be.visible');
    cy.get(this.weblocators.DescriptionmandatoryToggle).should('be.visible').click();
    cy.get(this.weblocators.asterisk).eq(1).contains('Description').should('not.exist');
    cy.get(this.weblocators.DescriptionmandatoryToggle).should('be.visible').click();
}
 Resourcesfield() {
       cy.get(this.weblocators.ResourcesshowToggle).should('be.visible');
    cy.get(this.weblocators.displayedPreview).contains('Resources').should('be.visible');
    cy.get(this.weblocators.ResourcesshowToggle).should('be.visible').click();
    cy.get(this.weblocators.displayedPreview).contains('Resources').should('not.exist');
    cy.get(this.weblocators.ResourcesshowToggle).should('be.visible').click();
 }
  Resourcesfield1() {
    cy.get(this.weblocators.ResourcesmandatoryToggle).should('be.visible');
    cy.get(this.weblocators.asterisk).eq(2).should('be.visible');
    cy.get(this.weblocators.ResourcesmandatoryToggle).should('be.visible').click();
    cy.get(this.weblocators.asterisk).eq(2).contains('Resources').should('not.exist');
     cy.get(this.weblocators.ResourcesmandatoryToggle).should('be.visible').click();
 }
  EvidenceCollectionfield() {
       cy.get(this.weblocators.EvidenceCollectionshowToggle).should('be.visible');
    cy.get(this.weblocators.displayedPreview).contains('Evidence Collection').should('be.visible');
    cy.get(this.weblocators.EvidenceCollectionshowToggle).should('be.visible').click();
    cy.get(this.weblocators.displayedPreview).contains('Evidence Collection').should('not.exist');
 }
  EvidenceCollectionfield1() {
    cy.get(this.weblocators.EvidenceCollectionmandatoryToggle).should('be.visible').click();
    cy.get(this.weblocators.asterisk).eq(3).should('be.visible');
    cy.get(this.weblocators.EvidenceCollectionmandatoryToggle).should('be.visible').click();
    cy.get(this.weblocators.asterisk).eq(3).contains('Evidence Collection').should('not.exist');
 }
 clickSaveBtn() {
    cy.contains(this.weblocators.SaveBtn).should('be.visible').click();
 }
 savewithout_Descriptionshow() {
   cy.get(this.weblocators.DescriptionshowToggle).should('be.visible').click();
 }
  savewithout_Resourcesshow() {
    cy.get(this.weblocators.ResourcesshowToggle).should('be.visible').click();
 }
  savewithout_EvidenceCollectionshow() {
    cy.get(this.weblocators.EvidenceCollectionshowToggle).should('be.visible').click();
 }
 clickonBackBtn() {
    cy.contains(this.weblocators.BackBtn).should('be.visible').click();
 }
 clickonNextBtn() {
   cy.contains(this.weblocators.NextBtn).should('be.visible').click(); 
 }
 selectdeselectSubject_EnterManually() {
    cy.get(".col-md-3").eq(8).contains('ENGLISH').click();
    cy.wait(2000);
    cy.contains(this.weblocators.ApplyMapping).should('be.visible').click();
 }
 clickonSelectFromMaster() {
    cy.contains(this.weblocators.SelectFromMaster).should('be.visible').click();
 }
 clickonEnterManually() {
    cy.contains(this.weblocators.EnterManually).should('be.visible').click();
}
selectdeselectSubject_SelectFromMaster() {
    cy.get(".col-md-3").eq(1).contains('Activity').click();
    cy.wait(2000);
    cy.contains(this.weblocators.ApplyMapping).should('be.visible').click();
}
 }


export default ActivitySetupPage;