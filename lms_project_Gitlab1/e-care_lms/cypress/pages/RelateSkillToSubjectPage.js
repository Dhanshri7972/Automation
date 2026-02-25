class RelateSkillToSubjectPage {

    weblocators = {

        setupTab2: '#mat-expansion-panel-header-0',
        relateSkillToSubjectsTab: "a[href='/setup/subjects_skills']",
        assignedSkillsListTitle: 'h5.mb-0',
        searchBar: "input[placeholder='Search...']",
        gradesearchFilter: "div#mat-select-value-0",
        subjectssearchFilter: "div#mat-select-value-1",
        exportButton: "span.mdc-button__label",

        searchresult: "tr[role='row']",

        clickonassignSkillsButton: "[href='/setup/assign_skills']",
        clickonSubjectdropdown: "#mat-select-5",
        selectsubject: "[role='option']",
        selectgrade: "#mat-mdc-checkbox-67-input",
        selectskill: "input#mat-mdc-checkbox-71-input",
        saveButton: "span.mdc-button__label",

        clickGradewise: ".mdc-label",
        clickonGradedropdown: "[name='grade']",
        selectgrade2: "[role='option']",
        selectsubject2: "div.selectable-box",
        clickcategorydropdown: "div.mat-mdc-select-arrow-wrapper",
        selectcategory: ".mdc-list-item__primary-text",
        clicktypedropdown: "div.mat-mdc-select-arrow-wrapper",
        selecttype: "span.mdc-list-item__primary-text",
        selectskill2: "{'span' , 'Android test again and again1'}",

        editicon: "td div button span i.material-symbols-outlined",
        deleteicon: "td div button span i.material-symbols-outlined",
    }

    clickOnSetupTab2() {
        cy.get(this.weblocators.setupTab2).contains('Setup').click();
    }
    clickRelateSkillToSubjectsTab() {
        cy.get(this.weblocators.relateSkillToSubjectsTab).click();
    }
    visibilityassignedSkillsListTitle() {
        cy.get(this.weblocators.assignedSkillsListTitle).contains('Assigned Skills List').should('be.visible');
    }
    visibilitysearchBar() {
        cy.get(this.weblocators.searchBar).should('be.visible');
    }
    visibilitygradesearchFilter() {
        cy.get(this.weblocators.gradesearchFilter).should('be.visible');
    }
    visibilitysubjectssearchFilter() {
        cy.get(this.weblocators.subjectssearchFilter).should('be.visible');
    }
    visibilityexportButton() {
        cy.get(this.weblocators.exportButton).contains('Export').should('be.visible');
    }
    typeInsearchBar(text) {
        cy.get(this.weblocators.searchBar).clear().type(text);
    }

    selectGradeFilter() {
        cy.get(this.weblocators.gradesearchFilter).click();
    }
    selectSubjectFilter() {
        cy.get(this.weblocators.subjectssearchFilter).click();
    }
    NewassignSkills() {
        cy.get(this.weblocators.clickonassignSkillsButton).click();
    }
    clickOnSubjectDropdown() {
        cy.get(this.weblocators.clickonSubjectdropdown).click();
    }
    clickonSelectedSubject() {
        cy.get(this.weblocators.selectsubject).contains("BIOLOGY").click();
    }
    selectGradeskill() {
        cy.get(this.weblocators.selectgrade).click();
    }
    selectSkills() {
        cy.get(this.weblocators.selectskill).click();
    }
    clickOnSaveButton() {
        cy.get(this.weblocators.saveButton).contains('Save').click();
    }

    selectGradewise() {
        cy.get(this.weblocators.clickGradewise).contains('Grade Wise').click();
    }
    clickOnGradedropdown() {
        cy.get(this.weblocators.clickonGradedropdown).click();
    }
    selectgrade2() {
        cy.get(this.weblocators.selectgrade2).contains("11").click();
    }
    selectsubject2() {
        cy.get(this.weblocators.selectsubject2).contains("CHEMISTRY").click();
    }
    clickcategorydropdown() {
        cy.get(this.weblocators.clickcategorydropdown).eq(1).click();
    }
    selectcategory() {
        cy.get(this.weblocators.selectcategory).contains("Interdisciplinary and Holistic Skills").click();
    }
    clicktypedropdown() {
        cy.get(this.weblocators.clicktypedropdown).eq(2).click();
    }
    selecttype() {
        cy.get(this.weblocators.selecttype).contains("Interdisciplinary Thinking").click();
    }
    selectskill2() {
        cy.contains('span', 'Android test again and again1').click();
    }
    clickediticon() {
        cy.get(this.weblocators.editicon).eq(0).click();
    }
    clickdeleteicon() {
        cy.get(this.weblocators.deleteicon).eq(1).click();
        cy.get(".mdc-button__label", { timeout: 2000 }).contains('Yes').click();
    }
    clickonexportButton() {
        cy.get(this.weblocators.exportButton).contains('Export').click();
    }


}


export default RelateSkillToSubjectPage;