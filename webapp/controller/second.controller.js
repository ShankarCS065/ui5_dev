sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("learnui5shankar.controller.second", {
        onInit() {

            this.getOwnerComponent().getRouter().getRoute("Routesecond").attachPatternMatched(this.onPatternMatched,this);
        },
        onBack:function(){
            this.getOwnerComponent().getRouter().navTo("Routefirst");
        },
        onPatternMatched:function(oEvent){
              var index = oEvent.getParameter("arguments").Index;
              this.getView().bindElement("/aEmployees/"+index);




            // var empId = this.getOwnerComponent().getModel().getProperty("/empid");
            // var empName = this.getOwnerComponent().getModel().getProperty("/empname");
            // var empDesig = this.getOwnerComponent().getModel().getProperty("/empdesig");
            // var empSkill = this.getOwnerComponent().getModel().getProperty("/empskill");
            // var empEmail = this.getOwnerComponent().getModel().getProperty("/empemail");
            // var empPhone = this.getOwnerComponent().getModel().getProperty("/empphone");

            // this.getView().byId("idTxtEmpId").setText(empId);
            // this.getView().byId("idTxtEmpName").setText(empName);
            // this.getView().byId("idTxtEmpDesig").setText(empDesig);
            // this.getView().byId("idTxtEmpSkill").setText(empSkill);
            // this.getView().byId("idTxtEmpEmail").setText(empEmail);
            // this.getView().byId("idTxtEmpPhone").setText(empPhone);


            

        }
    });
});