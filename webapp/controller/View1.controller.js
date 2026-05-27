sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
     "sap/m/MessageToast"
], (Controller, JSONModel,MessageToast) => {
    "use strict";

    return Controller.extend("my.project.project1.controller.View1", {
         onInit() {
            
                  const oData = {
                    name: "World",
                    "Products": [  

                        {
                            "ProductName": "Note Book",
                            "Product ID" : 1,
                            "category code":1,
                        },
                        {
                            "ProductName": "Pen",
                            "Product ID" : 2,
                            "category code" :1 
                        },
                        {
                            "ProductName": "Pencil",
                            "Product ID" : 3,
                            "category code" :2
                        }
                    ]       
            }
            const oModel = new JSONModel(oData);
            this.getView().setModel(oModel,"demoModel");
   },
   
        onPress: function () {
            MessageToast.show("Button Pressed!");
        },
        onGoToDemo: function () {
            this.getOwnerComponent().getRouter().navTo("Routedemo");
        },
         onGoToView3: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView3");
        },
         onGoToView2: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        }
    
    
    });
});