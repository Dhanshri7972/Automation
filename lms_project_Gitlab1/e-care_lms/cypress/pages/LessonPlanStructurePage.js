class LessonPlanStructurePage {

    weblocators = {

        setupTab4: '#mat-expansion-panel-header-0',
        LessonPlanStructureTab: "a[href='/setup/lesson_plan_structure']",
        LessonPlanStructureTitle: "{'h5','Lesson Plan Structure'}",
        searchBar: "input[placeholder='Search...']",
        CreateLessonPlanTemplateBtn: "{'span','+ Create Lesson Plan Template'}",
        exportBtn:"('span','Export')",
        inactiveicon:"td div button span i.material-symbols-outlined",
        viewediticon:"td div button span i.material-symbols-outlined",
        deleteicon: "td div button span i.material-symbols-outlined",

        SaveTemplateBtn: "Save Template",
        TemplateNameField: "Untitled template",
        DesriptionNameField: "Click here to add description",
        MarkasGlobalTemplateBtn: " Mark as Global Template " ,
        SectionNameField: "Section 1" ,

       // typeTemplateName: "span.title.fw-medium",
        typeTemplateName: "div.col-md-12",

        updateTemplateBtn: "('span','Update Template')",


    

}
    clickOnSetupTab4() {
        cy.get(this.weblocators.setupTab4).contains('Setup').click();
    }
    clickLessonPlanStructureTab() {
        cy.get(this.weblocators.LessonPlanStructureTab).click();
    }
    VisibleLessonPlanStructureTitle() {
        cy.contains('h5','Lesson Plan Structure').should('be.visible');
    }
    VisiblesearchBar() {
     cy.get(this.weblocators.searchBar).should('be.visible');
    }
    VisibleCreateLessonPlanTemplateBtn() {
        cy.contains('span','+ Create Lesson Plan Template').should('be.visible');
    }
    VisibleexportButton() {
        cy.contains('Export').should('be.visible');
    }
    Visibleinactiveicon() {
        cy.get(this.weblocators.inactiveicon).eq(1).should('be.visible');
    }
    Visibleviewediticon() { 
        cy.get(this.weblocators.viewediticon).eq(2).should('be.visible');
    }
    Visibledeleteicon() {
        cy.get(this.weblocators.deleteicon).eq(3).should('be.visible');
    }


    clickonCreateLPTBtn() {
        cy.contains('span','+ Create Lesson Plan Template').click();
    }
    VisibleCreateLessonPlanStructure() {
        cy.contains('h5','Create Lesson Plan Structure').should('be.visible');
    }
    VisibleSaveTemplateBtn() {
       cy.contains('span',this.weblocators.SaveTemplateBtn).should('be.visible'); 
    }
    VisibleTemplateNameField() {
       cy.contains('span',this.weblocators.TemplateNameField).should('be.visible'); 
    }
    VisibleDescriptionField() {
        cy.contains('a',this.weblocators.DesriptionNameField).should('be.visible'); 
    }
    VisibleMarkasGlobalTemplateBtn() {
         cy.contains('label',this.weblocators.MarkasGlobalTemplateBtn).should('be.visible'); 
    }
    VisibleSectionField() {
        cy.contains('span',this.weblocators.SectionNameField).should('be.visible'); 
    }
    enterTemplateNameField(templateName) {
        cy.contains('span',this.weblocators.TemplateNameField).should('be.visible').click()
       cy.get("input[formcontrolname='TemplateName']").clear().type(templateName);
        }
    enterDescriptionField(description)  {
        cy.contains('a',this.weblocators.DesriptionNameField).click()
        cy.get("input[formcontrolname='TemplateDescription']").click().type(description);
    }
    enterSectionField(SectionName) {
        cy.contains('span',this.weblocators.SectionNameField).should('be.visible').click()
        cy.contains('span',this.weblocators.SectionNameField).clear().type(SectionName);
    }
    DragDropTestbox() {
       // cy.get("[src='images/icons/Textbox.svg']").should('be.visible').drag("[src='images/icons/DragDropArrow.svg']");
//          cy.get('.cdk-drag')
//     .contains('img',' Textbox ')
//       .should('be.visible')
//       .trigger('mousedown', { which: 1 })

//     // Drop into canvas
//     cy.get('.cdk-drop-list')
//     .should('be.visible')
//    .trigger('mousemove', { clientX: 600, clientY: 400, force: true })
//     .trigger('mouseup', { force: true })
const dataTransfer = new DataTransfer();
cy.contains('Textbox')
    .should('be.visible')
    .trigger('mousedown', {
      button: 0,
      clientX: 200,
      clientY: 200,
      force: true
    });

  // Step 2: Move mouse over drop area (THIS IS REQUIRED)
  cy.contains('Drag and drop your fields here')
    .trigger('mousemove', {
      clientX: 600,
      clientY: 400,
      force: true
    });

  // Step 3: Release mouse
  cy.contains('Drag and drop your fields here')
    .trigger('mouseup', { force: true });

  // Step 4: Verify Textbox added
  cy.contains('Textbox').should('exist');


 //cy.get("app-field-options-menu div button[aria-haspopup='menu']").click();
    }

     clicksearchBar() {
        cy.wait(3000);
        const searchTests = [
            { input: "English", expectedType: "text", expected: "English" },
            { input: "2025", expectedType: "text", expected: "2025" },
            { input: "Description", expectedType: "text", expected: "Description" },
        ];

        searchTests.forEach((test) => {

            cy.get("form input[placeholder='Search...']").eq(0).clear().type(test.input);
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
        })
    }
    VerifyTooltips() {
      cy.get(this.weblocators.viewediticon).eq(6).trigger('mouseover')
      cy.get("div[role='tooltip']").eq(2).should('contain.text', 'View/Edit')
      cy.get(this.weblocators.deleteicon).eq(3).trigger('mouseover')
     // cy.get("div[role='tooltip']").eq(3).should('contain.text', 'Delete')
     cy.contains('div','Delete').should('be.visible');
 }
clickdeleteicon() {
        cy.get("form input[placeholder='Search...']").eq(0).clear().type("descriptionA_updated");
        cy.get(this.weblocators.deleteicon).eq(3).click();       
        cy.get(".mdc-button__label", { timeout: 2000 }).contains('Yes').click();
}
 clickonexportButton() {
       cy.contains('Export').should('be.visible').click();
    }

clickonViewEditicon() {
    cy.get(this.weblocators.viewediticon).eq(2).click();
}
clickonUpdateTemplate() {
   cy.contains('Update Template').should('be.visible').click();
}
}
export default LessonPlanStructurePage;