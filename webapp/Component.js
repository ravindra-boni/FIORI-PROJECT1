sap.ui.define([
    "sap/ui/core/UIComponent",
    "my/project/project1/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("my.project.project1.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            this.setModel(models.createDeviceModel(), "device");

            this.getRouter().initialize();
        }
    });
});