sap.ui.define([
    "sap/ui/core/mvc/Controller",
   
], function (Controller) {
    "use strict";

    return Controller.extend("my.project.project1.controller.login", {

        // ================= INIT =================
        onInit: function () {
        },
        clickMe: function(params){
            var oView = this.getView();
            var oControl = oView.byId("MyButton");

            oControl.setVisible(true);

         },
        onGoTotask: function () {
            this.getOwnerComponent().getRouter().navTo("Routetask");
        }
                

    });
});