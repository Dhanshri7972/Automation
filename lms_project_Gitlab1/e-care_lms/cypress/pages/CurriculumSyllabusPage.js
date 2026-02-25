class CurriculumSyllabusPage {
      weblocators = {
               Curriculum: 'Curriculum',  
               Syllabus: "a[href='/portal/syllabus']",
               CreateSyllabusBtn: '+ Create Syllabus',
               ExportBtn: 'Export',
               SearchBar: "[placeholder='Search Syllabus...']",

               SyllabusListBtn: 'Syllabus List',
               Syllabus2024_25: 'Syllabus 2024-25',
               Syllabus2025_26: 'Syllabus 2025-26',
               TitleField: ('label','Title'),
               ClassField:('label','Class'),
               SubjectField: "[name='Subject']",
               GradeWiseBtn:'Grade Wise',
               SectionWise: 'Section Wise',
               Section:"#mat-select-3",
               Save:'Save',

}
 clickonCurriculumTab() {
    cy.contains(this.weblocators.Curriculum).should('be.visible').click();
 }
 clickonSyllabusTab() {
    cy.get(this.weblocators.Syllabus).should('be.visible').click();
 }
 VisibleSyllabusTitle() {
    cy.contains('h5','Syllabus').should('be.visible');
 }
 VisibleCreateSyllabusBtn() {
    cy.contains(this.weblocators.CreateSyllabusBtn).should('be.visible')
}
VisibleExportBtn() {
    cy.contains(this.weblocators.ExportBtn).should('be.visible')
}
VisibleSearchBar() {
    cy.get(this.weblocators.SearchBar).should('be.visible')
}



clickonCreateSyllabusBtn() {
    cy.contains(this.weblocators.CreateSyllabusBtn).should('be.visible').click()
}
VisibleSyllabusListBtn() {
    cy.contains(this.weblocators.SyllabusListBtn).should('be.visible')
}
VisibleSyllabus2024_25() {
    cy.contains(this.weblocators.Syllabus2024_25).should('be.visible')
}
VisibleSyllabus2025_26() {
    cy.contains(this.weblocators.Syllabus2025_26).should('be.visible')
}
VisibleTitleField() {
    cy.contains(this.weblocators.TitleField).should('be.visible')
}
VisibleClassField() {
    cy.contains(this.weblocators.ClassField).should('be.visible')
}
VisibleSubjectField() {
    cy.get(this.weblocators.SubjectField).should('be.visible')
}
VisibleGradeWiseBtn() {
    cy.contains(this.weblocators.GradeWiseBtn).should('be.visible')
}
VisibleSectionWise() {
    cy.contains(this.weblocators.SectionWise).should('be.visible')
}
VisibleSection() {
    cy.get(this.weblocators.Section).should('be.visible')
}
VisibleSave() {
    cy.contains(this.weblocators.Save).should('be.visible')
}
clickonSectionWise() {
cy.contains(this.weblocators.SectionWise).should('be.visible').click();
}
clickonSyllabus2024_25() {
     cy.window().then((win) => {
     cy.stub(win, 'open').as('windowOpen');
  });
    cy.contains(this.weblocators.Syllabus2024_25).invoke('removeAttr', 'target').click();
    cy.wait(2000);
}
clickonSyllabus2025_26() {
     cy.window().then((win) => {
     cy.stub(win, 'open').callsFake((url) => {
      win.location.href = url;
    });
  });
    cy.contains(this.weblocators.Syllabus2025_26).invoke('removeAttr', 'target').click();
    cy.wait(2000);
}

enterTitleField(text) {
    cy.contains(this.weblocators.TitleField).should('be.visible').click().type(text);
}
selectClassField() {
    cy.get('span.mat-mdc-select-placeholder.mat-mdc-select-min-line').eq(0).should('be.visible').click();
    cy.contains('span','7').click();
}
selectSubjectField() {
    cy.get("[name='Subject']").should('be.visible').click();
    cy.contains('span','ENGLISH').click();
}
clickonAddEnglish1() {
    cy.contains('Add English 1').should('be.visible').click();
}
enterTopic1(text) {
    cy.contains('mat-label','English').should('be.visible').type(text);
    cy.wait(1000);
}
clickonSave() {
    cy.contains(this.weblocators.Save).should('be.visible').click();    
}
selectsectionA() {
    cy.get("[name='ClassID']").should('be.visible').click();
    cy.get("[role='option']").eq(0).click();
    cy.get('body').click(0, 0);
}
clickonAddunit() {
    cy.contains('span', '+ Add English').should('be.visible').click();
}
clickonAddEnglish2() {
    cy.contains('Add English 2').should('be.visible').click();
}
enterTopic2(text) {
    cy.get("[type='text']").eq(6).should('be.visible').type(text);
    cy.wait(1000);
}
clickonAddEnglish3() {
    cy.contains('Add English 3').should('be.visible').click();
}
clickonAddunit2() {
    cy.get('span.mdc-evolution-chip__text-label.mat-mdc-chip-action-label').eq(3).should('be.visible').click();
}
clickonRemoveunit() {
    cy.get("[color='warn']").eq(1).should('be.visible').click();
}
clickonupwardarrow() {
cy.get("span.mat-expansion-indicator").eq(5).should('be.visible').click();
}
enterserchBar(text) {
    cy.get(this.weblocators.SearchBar).should('be.visible').clear().type(text);
    cy.wait(1000);
}
clickonViewEditicon() {
    cy.contains('i','visibility').should('be.visible').click();
}
clickonKebabMenu() {
    cy.contains('i',' more_vert ').should('be.visible').click();
}
clickonEdit() {
    cy.contains('span',' Edit ').should('be.visible').click();
}
updateTitleField(text) {
    cy.get("#mat-input-3").should('be.visible').click().clear().type(text);
}
clickonUpdateBtn() {
    cy.get('button.daxa.mdc-button.mdc-button--unelevated.mat-mdc-unelevated-button.mat-unthemed.mat-mdc-button-base').eq(1).contains('Update').click();
}
clickondeleteicon() {
    cy.contains('i','Delete').should('be.visible').click();   
        cy.get(".mdc-button__label", { timeout: 2000 }).contains('Yes').click();
}
clickonPublishicon() {
    cy.contains('i','published_with_changes').should('be.visible').click();   
        cy.get(".mdc-button__label", { timeout: 2000 }).contains('Yes').click();
}
clickonunpublishicon() {
    cy.contains('i','drafts').should('be.visible').click();   
        cy.get(".mdc-button__label", { timeout: 2000 }).contains('Yes').click();
}
}
export default CurriculumSyllabusPage;