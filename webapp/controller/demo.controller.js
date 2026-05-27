sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel"
], function (Controller, Fragment, JSONModel) {
    "use strict";

    return Controller.extend("my.project.project1.controller.demo", {

        onInit: function () {

            var oData = {
                name: "Praveen",
                email: "praveen@mail.com",
                phone: "9876543210",
                age: 25,

                address: {
                    street: "MG Road",
                    city: "Hyderabad",
                    state: "Telangana",
                    country: "India",
                    postalCode: 500001
                },

                projects: [
                    {
                        projectId: "P100",
                        name: "SAP BTP Integration",
                        status: "Completed",
                        budget: 15000
                    },
                    {
                        projectId: "P200",
                        name: "Order API",
                        status: "In Progress",
                        budget: 8200
                    }
                ],

             skills: [
  { name: "Java" },
  { name: "Node.js" },
  { name: "JavaScript" }
]
            };

            this.getView().setModel(new JSONModel(oData));

            this.getView().setModel(new JSONModel({
                editMode: true
            }), "ui");
        },

        onToggleEdit: function (oEvent) {
            var bState = oEvent.getParameter("state");
            this.getView().getModel("ui").setProperty("/editMode", bState);
        },

        onAddressPress: function () {

            if (!this._oAddressDialog) {
                this._oAddressDialog = Fragment.load({
                    name: "my.project.project1.fragments.DialogAddress",
                    controller: this
                }).then(oDialog => {
                    this.getView().addDependent(oDialog);
                    return oDialog;
                });
            }

            this._oAddressDialog.then(oDialog => {
                oDialog.setModel(this.getView().getModel());
                oDialog.bindElement("/address");
                oDialog.open();
            });
        },

        onProjectPress: function (oEvent) {

            var oContext = oEvent.getSource().getBindingContext();

            if (!this._oProjectDialog) {
                this._oProjectDialog = Fragment.load({
                    name: "my.project.project1.fragments.Dialog",
                    controller: this
                }).then(oDialog => {
                    this.getView().addDependent(oDialog);
                    return oDialog;
                });
            }

            this._oProjectDialog.then(oDialog => {
                oDialog.setModel(this.getView().getModel());
                oDialog.bindElement(oContext.getPath());
                oDialog.open();
            });
        },

        onCloseDialog: function () {
            if (this._oAddressDialog) this._oAddressDialog.then(d => d.close());
            if (this._oProjectDialog) this._oProjectDialog.then(d => d.close());
        }

    });
});