sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, MessageToast, Filter, FilterOperator) {
    "use strict";
    
    return Controller.extend("my.project.project1.controller.View2", {

        onInit: function () {

            // ✅ COMBINED DATA
            var oData = {
                Products: [
                    { Name: "Laptop", Price: "50000", Location: "Vizag" },
                    { Name: "Phone", Price: "20000", Location: "VZM" },
                    { Name: "Tablet", Price: "30000", Location: "RYM" },
                    { Name: "Monitor", Price: "15000", Location: "HYD" },
                    { Name: "Keyboard", Price: "20000", Location: "MUB" }
                ],
                users: [
                    { username: "angelhuffman", firstName: "Angel", lastName: "Huffman", age: 23 },
                    { username: "clydeguess", firstName: "Clyde", lastName: "Guess", age: 44 },
                    { username: "elaine", firstName: "Elaine", lastName: "Stewart", age: 19 }
                ]
            };

            var oModel = new JSONModel(oData);

            this.getView().setModel(oModel);
        },

    // ✅ ADD YOUR FUNCTION HERE (INSIDE)
    onFilterByPriceLocation: function () {

        var sPrice = this.byId("priceInput").getValue();
        var sLocation = this.byId("locationInput").getValue();

        var oBinding = this.byId("productTable").getBinding("items");

        var aFilters = [];

        if (sPrice) {
            aFilters.push(new Filter("Price", FilterOperator.EQ, sPrice));
        }

        if (sLocation) {
            aFilters.push(new Filter("Location", FilterOperator.Contains, sLocation));
        }

        // AND condition
        oBinding.filter(aFilters);

        MessageToast.show("Filter Applied");
    }

});
});









