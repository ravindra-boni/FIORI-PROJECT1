sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("my.project.project1.controller.task", {

        onInit: function () {

            var oData = {
                regions: [
                    { key: "IN", text: "India" },
                    { key: "US", text: "USA" }
                ],
                businessAreas: [
                    { key: "BA1", text: "Finance" }
                ],
                offices: [
                    { key: "OF1", text: "Hyderabad" }
                ],
                services: [
                    { key: "S1", text: "IT Service" }
                ]
            };

            this.getView().setModel(new JSONModel(oData));

            this.getView().setModel(new JSONModel([]), "reportModel");
        },

        onSearch: function () {

            var aData = [
                {
                    office: "DFAM",
                    order: "8000000007-00001",
                    amount: "25.00 USD",
                    qty: "12 EA",
                    status: "Processed",
                    dfr: "9000029280-002",
                    prqDiff: "",
                    poDiff: "",
                    grant: "GF180002",
                    grantDays: "1343",
                    fund: "409458-001"
                },
                {
                    office: "DFAM",
                    order: "8000000008-00001",
                    amount: "1200.00 USD",
                    qty: "4 EA",
                    status: "Processed",
                    dfr: "9000039588-001",
                    prqDiff: "",
                    poDiff: "",
                    grant: "GF180002",
                    grantDays: "1343",
                    fund: "409460-001"
                }
            ];

    // STEP 1: calculate total
    var total = aData.reduce(function (sum, item) {
        return sum + parseFloat(item.amount);
    }, 0);

    // STEP 2: build new array with TOTAL ROW
    var aFinal = [];

    aFinal.push({
        office: "",
        order: "Total Order Item Amount",
        amount: "20 USD",
        qty: "",
        status: "",
        dfr: "",
        grant: "",
        fund: ""
    });

    // STEP 3: push real rows
    aFinal = aFinal.concat(aData);
            this.getView().getModel("reportModel").setData(aFinal);
        
        },

        onDFRClick: function (oEvent) {
            var value = oEvent.getSource().getText();
            MessageToast.show("DFR clicked: " + value);
        },

        onExport: function () {
            MessageToast.show("Export triggered");
        },
        
        onSettings: function () {
            MessageToast.show("Settings opened");
        }

    });
});