sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], (Controller,Filter,FilterOperator,Sorter) => {
    "use strict";

    return Controller.extend("learnui5shankar.controller.first", {
        onInit() {
        },
        onPress:function(){
             //alert("shankar testing"); 
             this.getOwnerComponent().getRouter().navTo("Routesecond");
        },
        onSelRelation:function(oEvent){
          var selRel = oEvent.getParameter("selectedItem").getText();
          console.log(selRel);
        },
        onSelRelCB:function(oEvent){
          var selRelCB = oEvent.getParameter("selectedItem").getText();
          console.log(selRelCB);
        },
        onSelLangs:function(oEvent){
          var aLangItems = oEvent.getParameter("selectedItems");
          for(var i = 0;i<aLangItems.length;i++){
            console.log(aLangItems[i].getText());
          }
        },
        onSelGender:function(oEvent){
          var index = oEvent.getParameter("selectedIndex");
          if(index===0){
            console.log("Male");
          }else{
            console.log("Female");
          }
        },
        onSelChB:function(oEvent){
            var bIsChecked = oEvent.getParameter("selected");
            if(bIsChecked===true){
                console.log("you are married");
            }else{
                console.log("you are still batchler");
            }
        },
        onSelEmp:function(oEvent){
            // var empId = oEvent.getParameter("listItem").getBindingContext().getProperty("empid");
            // console.log(empId);

            var sPath = oEvent.getParameter("listItem").getBindingContext().getPath();
            var index = sPath.split("/")[2];
            //alert(index);
            this.getOwnerComponent().getRouter().navTo("Routesecond",{
                Index: index
            });
            // console.log(sPath);
            // alert(sPath);
        },    
        OnSearchEmp:function(oEvent){
            var value = oEvent.getParameter("newValue");
            var aFilter=[];
            if(value !== ""){
                var oFilter = new Filter("empname",FilterOperator.Contains,value);
                aFilter.push(oFilter);
            }
            this.getView().byId("idlistemp").getBinding("items").filter(aFilter);
        },
        sortAsc:function(){
           var oSorter = new Sorter("empname",false);
           this.getView().byId("idlistemp").getBinding("items").sort(oSorter);
        },
        sortDesc:function(){
           var oSorter = new Sorter("empname",true);
           this.getView().byId("idlistemp").getBinding("items").sort(oSorter);
        },
        onF4HelpPress:function(){
           //alert("shankar testing");
           if(!this._dialog){
             this._dialog = sap.ui.xmlfragment(this.getView().getId(),"learnui5shankar.view.EmpF4Help",this);
             this.getView().addDependent(this._dialog);
           }
           this._dialog.open();
        },
        onClose:function(){
            this._dialog.close();
        },
        onSelEmpFromF4Help:function(){

        },
        onSubmit:function(){
            
            var empId = this.getView().byId("idIpEmpId").getValue();
            var empName = this.getView().byId("idIpEmpName").getValue();
            var empDesig = this.getView().byId("idIpEmpDesig").getValue();
            var empSkill = this.getView().byId("idIpEmpSkill").getValue();
            var empEmail = this.getView().byId("idIpEmpEmail").getValue();
            var empPhone = this.getView().byId("idIpEmpPhone").getValue();

            var allfine = true;

            //this code for employee id
            if(empId === ""){ // this for mandatory 
                allfine = false;
                this.getView().byId("idIpEmpId").setValueState("Error");
                this.getView().byId("idIpEmpId").setValueStateText("Employee ID is mandatory please fill it");
            }
            else{  // this is for data validation

                this.getView().byId("idIpEmpId").setValueState("None");
                var empIdRegExp = /^[0-9]+$/;
                if(!empId.match(empIdRegExp) || empId.length !== 8){
                    allfine = false;
                    this.getView().byId("idIpEmpId").setValueState("Error");
                    this.getView().byId("idIpEmpId").setValueStateText("Employee ID should be only digit of length 8 ");
                }

            }


             //this code for employee name
            if(empName === ""){ // this for mandatory 
                allfine = false;
                this.getView().byId("idIpEmpName").setValueState("Error");
                this.getView().byId("idIpEmpName").setValueStateText("Employee Name is mandatory please fill it");
            }
            else{  // this is for data validation

                this.getView().byId("idIpEmpName").setValueState("None");
                var empNameRegExp = /^[a-zA-Z]+$/;
                if(!empName.match(empNameRegExp)){
                    allfine = false;
                    this.getView().byId("idIpEmpName").setValueState("Error");
                    this.getView().byId("idIpEmpName").setValueStateText("Employee Name should be only alphabates of max length 20 ");
                }

            }

             //this code for employee Designation
            if(empDesig === ""){ // this for mandatory 
                allfine = false;
                this.getView().byId("idIpEmpDesig").setValueState("Error");
                this.getView().byId("idIpEmpDesig").setValueStateText("Employee Designation is mandatory please fill it");
            }
            else{  // this is for data validation

                this.getView().byId("idIpEmpDesig").setValueState("None");
                var empDesigRegExp = /^[a-zA-Z]+$/;
                if(!empDesig.match(empDesigRegExp)){
                    allfine = false;
                    this.getView().byId("idIpEmpDesig").setValueState("Error");
                    this.getView().byId("idIpEmpDesig").setValueStateText("Employee Designation should be only alphabates");
                }

            }

             //this code for employee Skills
            if(empSkill === ""){ // this for mandatory 
                allfine =false;
                this.getView().byId("idIpEmpSkill").setValueState("Error");
                this.getView().byId("idIpEmpSkill").setValueStateText("Employee Skills is mandatory please fill it");
            }
            else{  // this is for data validation

                this.getView().byId("idIpEmpSkill").setValueState("None");
                var empSkillRegExp = /^[a-zA-Z0-9]+$/;
                if(!empSkill.match(empSkillRegExp)){
                    allfine = false;
                    this.getView().byId("idIpEmpSkill").setValueState("Error");
                    this.getView().byId("idIpEmpSkill").setValueStateText("Employee Skills should be only alphanumeric.");
                }

            }


             //this code for employee Email
            if(empEmail === ""){ // this for mandatory 
                allfine = false;
                this.getView().byId("idIpEmpEmail").setValueState("Error");
                this.getView().byId("idIpEmpEmail").setValueStateText("Employee Email is mandatory please fill it");
            }
            else{  // this is for data validation

                this.getView().byId("idIpEmpEmail").setValueState("None");
                var empEmailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                if(!empEmail.match(empEmailRegExp)){
                    allfine = false;
                    this.getView().byId("idIpEmpEmail").setValueState("Error");
                    this.getView().byId("idIpEmpEmail").setValueStateText("Employee Email should follow email format.");
                }

            }

             //this code for employee Phone
            if(empPhone === ""){ // this for mandatory
                allfine = false; 
                this.getView().byId("idIpEmpPhone").setValueState("Error");
                this.getView().byId("idIpEmpPhone").setValueStateText("Employee Email is mandatory please fill it");
            }
            else{  // this is for data validation

                this.getView().byId("idIpEmpPhone").setValueState("None");
                var empPhoneRegExp = /^[0-9]+$/;
                if(!empPhone.match(empPhoneRegExp) || empPhone.length !==10){
                    allfine = false;
                    this.getView().byId("idIpEmpPhone").setValueState("Error");
                    this.getView().byId("idIpEmpPhone").setValueStateText("Employee Phone number should be only digit of length 10");
                }

            }
           
            if(allfine===true){
                alert("you have enter all values correctly");
            }
        


            




            //  var name = this.getView().byId("idIpName").getValue();
            //  var msg = "Welcome To " + name;
            //  this.getView().byId("idTxtMsg").setText(msg);

            //  var aligment = this.getView().byId("idIpAlign").getValue();
            //  this.getView().byId("idTxtMsg").setTextAlign(aligment);

            //  //disable input fileds
            //  this.getView().byId("idIpName").setEnabled(false);
            //  this.getView().byId("idIpAlign").setEnabled(false);
        },

        onPreview:function(){

            // var empId = this.getView().byId("idIpEmpId").getValue();
            // var empName = this.getView().byId("idIpEmpName").getValue();
            // var empDesig = this.getView().byId("idIpEmpDesig").getValue();
            // var empSkill = this.getView().byId("idIpEmpSkill").getValue();
            // var empEmail = this.getView().byId("idIpEmpEmail").getValue();
            // var empPhone = this.getView().byId("idIpEmpPhone").getValue();

            // this.getOwnerComponent().getModel().setProperty("/empid",empId);
            // this.getOwnerComponent().getModel().setProperty("/empname",empName);
            // this.getOwnerComponent().getModel().setProperty("/empdesig",empDesig);
            // this.getOwnerComponent().getModel().setProperty("/empskill",empSkill);
            // this.getOwnerComponent().getModel().setProperty("/empemail",empEmail);
            // this.getOwnerComponent().getModel().setProperty("/empphone",empPhone);


            
            this.getOwnerComponent().getRouter().navTo("Routesecond");
            

        },
        OnHide:function(){
            var txtonBtn = this.getView().byId("idBtnHide").getText();
            
            if(txtonBtn === "Hide"){
            this.getView().byId("idIpName").setVisible(false);
            this.getView().byId("idLblName").setVisible(false);
            this.getView().byId("idIpName").setVisible(false);
            this.getView().byId("idLblAlign").setVisible(false);
            this.getView().byId("idIpAlign").setVisible(false);

            this.getView().byId("idBtnHide").setText("Show");
            } 
            else{
            this.getView().byId("idIpName").setVisible(true);
            this.getView().byId("idLblName").setVisible(true);
            this.getView().byId("idIpName").setVisible(true);
            this.getView().byId("idLblAlign").setVisible(true);
            this.getView().byId("idIpAlign").setVisible(true);

            this.getView().byId("idBtnHide").setText("Hide");


            }
            
        }
    });
});