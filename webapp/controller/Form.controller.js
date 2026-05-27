sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], function (Controller, JSONModel, MessageBox) {
    "use strict";

    return Controller.extend("my.project.project1.controller.Form", {

        onInit: function () {

            var oData = {
                categories: [
                    {
                        key: "display",
                        text: "Display Controls",
                        sub: [
                            { name: "Text" },
                            { name: "Label" },
                            { name: "ObjectStatus" },
                            { name: "ObjectNumber" },
                            { name: "Image" }
                        ]
                    },
                    {
                        key: "input",
                        text: "Input Controls",
                        sub: [
                            { name: "Input" },
                            { name: "TextArea" },
                            { name: "Select" },
                            { name: "ComboBox" },
                            { name: "CheckBox" },
                            { name: "RadioButton" },
                            { name: "DatePicker" }
                        ]
                    },
                    {
                        key: "action",
                        text: "Action Controls",
                        sub: [
                            { name: "Button" },
                            { name: "ToggleButton" },
                            { name: "Link" },
                            { name: "MenuButton" }
                        ]
                    },
                    {
                        key: "layout",
                        text: "Layout Controls",
                        sub: [
                            { name: "VBox" },
                            { name: "HBox" },
                            { name: "FlexBox" },
                            { name: "Grid" },
                            { name: "SimpleForm" }
                        ]
                    },
                    {
                        key: "container",
                        text: "Container Controls",
                        sub: [
                            { name: "Page" },
                            { name: "App" },
                            { name: "Dialog" },
                            { name: "Popover" },
                            { name: "Panel" }
                        ]
                    },
                    {
                        key: "list",
                        text: "List & Table Controls",
                        sub: [
                            { name: "List" },
                            { name: "StandardListItem" },
                            { name: "Table" },
                            { name: "ColumnListItem" }
                        ]
                    },
                    {
                        key: "navigation",
                        text: "Navigation Controls",
                        sub: [
                            { name: "NavContainer" },
                            { name: "SplitApp" },
                            { name: "Shell" }
                        ]
                    }
                ]
            };

            this.getView().setModel(new JSONModel(oData));
        },

        onCategoryChange: function (oEvent) {
            var oItem = oEvent.getParameter("selectedItem");
            if (!oItem) return;

            this._selectedCategory = oItem.getBindingContext().getObject();
        },

        onGoPress: function () {

            if (!this._selectedCategory) {
                MessageBox.warning("Please select category");
                return;
            }

            // Create model for list
            var oResultModel = new JSONModel(this._selectedCategory.sub);
            this.getView().setModel(oResultModel, "resultModel");
        }

    });
});