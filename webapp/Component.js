sap.ui.define([
    "sap/ui/core/UIComponent",
    "learnui5shankar/model/models",
    "sap/ui/model/json/JSONModel"
], (UIComponent, models,JSONModel) => {
    "use strict";

    return UIComponent.extend("learnui5shankar.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // //Json model
            // var oModel = new JSONModel({
            //     empid:"",
            //     empname:"",
            //     empdesig:"",
            //     empskill:"",
            //     empemail:"",
            //     empphone:""
            // });
            // this.setModel(oModel);


          //Json model
            var oModel = new JSONModel("model/data.json");
            this.setModel(oModel);


            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});