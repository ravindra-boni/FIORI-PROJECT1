sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/Sorter"
], function (Controller, JSONModel, Filter, FilterOperator, Sorter) {

    "use strict";

    return Controller.extend("my.project.project1.controller.Filter", {

        onInit: function () {

            var oData = {
                employees: [
                    { name: "John", age: 25 },
                    { name: "Anna", age: 30 },
                    { name: "Peter", age: 22 },
                    { name: "David", age: 35 }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "emp");
        },

        // 🔹 FILTER: age > 25
        onFilter: function () {

            var oTable = this.byId("empTable");
            var oBinding = oTable.getBinding("items");

            var oFilter = new Filter("age", FilterOperator.GT, 25);

            oBinding.filter([oFilter]);
        },

        // 🔹 SORT: age ascending
        onSort: function () {

            var oTable = this.byId("empTable");
            var oBinding = oTable.getBinding("items");

            var oSorter = new Sorter("age", false); // false = ascending

            oBinding.sort(oSorter);
        },

        // 🔹 RESET
        onReset: function () {

            var oTable = this.byId("empTable");
            var oBinding = oTable.getBinding("items");

            oBinding.filter([]);
            oBinding.sort(null);
        }
    });

});