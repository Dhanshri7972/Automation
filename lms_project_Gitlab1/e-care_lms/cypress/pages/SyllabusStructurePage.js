class SyllabusStructurePage {

    weblocators = {

        setupTab3: '#mat-expansion-panel-header-0',
        syllabusStructureTab: "a[href='/setup/syllabus_structure']",
        syllabusStructureTitle: 'div h5.mb-0',
        addNewSyllabusButton: '+ Create New Syllabus Structure',
        delinkButton: "button[color='warn']",
        exportButton: "span.mdc-button__label",
        searchBar: "input[placeholder='Search syllabus structures...']",
        editicon: "td div button span i.material-symbols-outlined",
        applyicon: "td div button span i.material-symbols-outlined",
        deleteicon: "i.material-symbols-outlined.text-danger",

        createSyllabusStructurePOpupTitle: 'h5.mb-0',
        syllabusStructureName: "input#mat-input-1",
        mainlevelName: "input#mat-input-2",
        sublevelName1: "input#mat-input-3",
        sublevelName2: "input#mat-input-4",
        sublevelName3: "input#mat-input-5",
        saveButton: "span.mdc-button__label",
        cancelButton: "span.mdc-button__label",

        updateButton: "span.mdc-button__label",
    }
    clickOnSetupTab3() {
        cy.get(this.weblocators.setupTab3).click();
    }
    clickSyllabusStructureTab() {
        cy.get(this.weblocators.syllabusStructureTab).click();
    }
    visiblesyllabusStructureTitle() {
        cy.get(this.weblocators.syllabusStructureTitle).contains('Syllabus Structure').should('be.visible');
    }
    visibledelinkButton() {
        cy.get(this.weblocators.delinkButton).contains('Delink').should('be.visible');
    }
    visibleaddNewSyllabusButton() {
        cy.contains('button', this.weblocators.addNewSyllabusButton).should('be.visible');
    }
    visibleexportButton() {
        cy.get(this.weblocators.exportButton).contains('Export').should('be.visible');
    }
    visibleediticon() {
        cy.contains('td div button span i.material-symbols-outlined', 'edit').should('be.visible');
    }
    visibleapplyicon() {
        cy.contains('td div button span i.material-symbols-outlined', 'playlist_add_check').should('be.visible');
    }
    visibledeleteicon() {
        cy.contains('i.material-symbols-outlined.text-danger', 'Delete').should('be.visible');
    }

    clicksearchBar() {
        cy.wait(3000);
        const searchTests = [
            { input: "English", expectedType: "text", expected: "English" },
            { input: "25", expectedType: "text", expected: "25" },
            { input: "ENGLISH", expectedType: "text", expected: "English" },
            { input: "MarathiX", expectedType: "noData" }
        ];

        searchTests.forEach((test) => {

            cy.get(this.weblocators.searchBar).type(test.input);
            cy.wait(3000);

            if (test.expectedType === "text") {
                cy.get("td[role='cell']")
                    .should("be.visible")
                    .and("contain.text", test.expected);
            }
            else if (test.expectedType === "noData") {
                cy.get("img[src='images/no-data-found.png']")
                    .should("be.visible");
            }

            cy.get(this.weblocators.searchBar).clear();
        })
    }
    clickAddNewSyllabusButton() {
        cy.contains('button', this.weblocators.addNewSyllabusButton).click();
    }
    entersyllabusStructureName(structureName) {
        cy.get(this.weblocators.syllabusStructureName).clear().type(structureName);
    }
    entermainlevelName(MLName) {
        cy.get(this.weblocators.mainlevelName).clear().type(MLName);
    }
    entersublevelName1(SL1Name) {
        cy.get(this.weblocators.sublevelName1).clear().type(SL1Name);
    }
    entersublevelName2(SL2Name) {
        cy.get(this.weblocators.sublevelName2).clear().type(SL2Name);
    }
    entersublevelName3(SL3Name) {
        cy.get(this.weblocators.sublevelName3).clear().type(SL3Name);
    }
    clickSaveButton() {
        cy.get(this.weblocators.saveButton).contains('Save').click();
    }

    elementsofCreateSyllabusPopup() {
        cy.get(this.weblocators.addNewSyllabusButton).click();
    }
    visiblecreateSSPOpupTitle() {
        cy.get(this.weblocators.createSyllabusStructurePOpupTitle).contains('Create Syllabus Structure').should('be.visible');
    }
    checkplaceholderCreateSSPopup() {
        cy.get(this.weblocators.syllabusStructureName).should('have.attr', 'placeholder', ' e.g., Math Syllabus Structure 2025');
    }
    checkmainlevelplaceholders() {
        cy.get(this.weblocators.mainlevelName).should('have.attr', 'placeholder', ' e.g., Unit or Chapter');
    }
    checksublevel1placeholders() {
        cy.get(this.weblocators.sublevelName1).should('have.attr', 'placeholder', 'e.g., Section');
    }
    checksublevel2placeholders() {
        cy.get(this.weblocators.sublevelName2).should('have.attr', 'placeholder', 'e.g., Lesson');
    }
    checksublevel3placeholders() {
        cy.get(this.weblocators.sublevelName3).should('have.attr', 'placeholder', 'e.g., Topic');
    }
    checktoggleBtnSSPopup() {
        cy.get("#mat-mdc-slide-toggle-0-button").should('be.visible');
        cy.get("[aria-checked='false']").should('be.visible');
    }
    checkSaveBtnSSPopup() {
        cy.get(this.weblocators.saveButton).contains('Save').should('be.visible');
    }
    checkCancelBtnSSPopup() {
        cy.get(this.weblocators.cancelButton).contains('Cancel').should('be.visible');
    }
    checkSSMandatoryFieldsValidation() {
        cy.get("div.error.text-danger.small").contains('Syllabus Structure name is required').should('be.visible');
    }
    checkMLMandatoryFieldValidation() {
        cy.get("div.error.text-danger.small").contains('Main Level is required.').should('be.visible');
    }
    MandatoryFieldsON_sublevel1() {
        cy.get("#mat-mdc-slide-toggle-2-button").click();
    }
    MandatoryFieldsON_sublevel2() {
        cy.get("#mat-mdc-slide-toggle-4-button").click();
    }
    MandatoryFieldsON_sublevel3() {
        cy.get("#mat-mdc-slide-toggle-6-button").click();
    }
    clickoneditIcon() {
        cy.contains('td div button span i.material-symbols-outlined', 'edit').should('be.visible').click();
    }
    clickonupdateButton() {
        cy.get(this.weblocators.updateButton).contains('Update').click();
    }
    clickonapplyIcon() {
        cy.contains('td div button span i.material-symbols-outlined', 'playlist_add_check').should('be.visible').click();
    }
    enterInSearchapplyPopup(text) {
        cy.get("[style='margin-top: 19px;']").type(text)
    }
    validateRst_enterInSearchapplyPopup() {
        cy.get("[style='font-size: 14px;']").contains('ART').click();
    }
    clickSaveapplyPopup() {
        cy.get('button:visible').contains('Save', { timeout: 2000 }).click();
    }
    clickDeleteIcon() {
        cy.contains('i.material-symbols-outlined.text-danger', 'Delete').should('be.visible').click();
        cy.get(".mdc-button__label", { timeout: 2000 }).contains('Yes').click();
    }
    clickondelinkBtn() {
        cy.get(this.weblocators.delinkButton).contains('Delink').click();
    }
    enterInSearchdelinkPopup() {
        cy.get("mat-card-subtitle form.search-box.position-relative.ng-untouched.ng-pristine.ng-valid").clear().type('7');
        cy.get("#mat-mdc-checkbox-4-input").eq(0).click();
    }
    clickondelinkBtnonpopup() {
        cy.get('div.btn-box').eq(2).should('be.visible').within(() => {
            cy.contains('button', 'Delink').click({ force: true });
        });
        cy.get("[style='text-align: right;']").should('be.visible').within(() => {
            cy.contains('span', 'Yes').click();
        });
    }
    clickonexportbutton() {
        cy.get(this.weblocators.exportButton).contains('Export').click();
    }

}
export default SyllabusStructurePage;
