sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel"
], function (Controller, Fragment, JSONModel) {
    "use strict";

    return Controller.extend("my.project.project1.controller.View3", {

        // ================= INIT =================
        onInit: function () {

            var oData = {
                departments: [
                    { name: "IT" },
                    { name: "HR" },
                    { name: "Finance" },
                    { name: "Admin" }
                ],
                skills: [
                    { name: "JavaScript" },
                    { name: "SAPUI5" },
                    { name: "ABAP" }
                ],
                       addresses: [
            { name: "Hyderabad" },
            { name: "Bangalore" },
            { name: "Chennai" },
            { name: "Pune" }
        ]
            };

            this.getView().setModel(new JSONModel(oData));
        },

        // ================= OPEN DEPT F4 =================
        onDeptF4: function () {

            var oModel = this.getView().getModel();

            var oDialogModel = new JSONModel({
                title: "Departments",
                items: oModel.getProperty("/departments")
            });

            this._openValueHelp(oDialogModel, "dept");
        },

        // ================= OPEN SKILL F4 =================
        onSkillF4: function () {

            var oModel = this.getView().getModel();

            var oDialogModel = new JSONModel({
                title: "Skills",
                items: oModel.getProperty("/skills")
            });

            this._openValueHelp(oDialogModel, "skill");
        },

        onAddressF4: function () {

    var oModel = this.getView().getModel();

    var oDialogModel = new sap.ui.model.json.JSONModel({
        title: "Addresses",
        items: oModel.getProperty("/addresses")
    });

    this._openValueHelp(oDialogModel, "address");
},

        // ================= COMMON DIALOG =================
        _openValueHelp: function (oDialogModel, sType) {

            this._sType = sType; // remember which input triggered

            if (!this._oDialog) {

                Fragment.load({
                    name: "my.project.project1.fragments.ValueHelpDialog",
                    controller: this
                }).then(function (oDialog) {

                    this._oDialog = oDialog;
                    this.getView().addDependent(oDialog);

                    this._oDialog.setModel(oDialogModel, "dialogModel");
                    this._oDialog.open();

                }.bind(this));

            } else {

                this._oDialog.setModel(oDialogModel, "dialogModel");
                this._oDialog.open();
            }
        },

        // ================= ITEM SELECT =================
        onItemSelect: function (oEvent) {

            var oItem = oEvent.getParameter("listItem");
            var sValue = oItem.getTitle();

            if (this._sType === "dept") {
                this.byId("deptInput").setValue(sValue);
            } else if (this._sType === "skill") {
                this.byId("skillInput").setValue(sValue);
            }

            this._oDialog.close();
        },
        onItemSelect: function (oEvent) {

    var oItem = oEvent.getParameter("listItem");
    var sValue = oItem.getTitle();

    if (this._sType === "dept") {
        this.byId("deptInput").setValue(sValue);

    } else if (this._sType === "skill") {
        this.byId("skillInput").setValue(sValue);

    } else if (this._sType === "address") {
        this.byId("addressInput").setValue(sValue);
    }

    this._oDialog.close();
},

        // ================= CLOSE =================
        onCloseDialog: function () {
            if (this._oDialog) {
                this._oDialog.close();
            }
        }

    });
});