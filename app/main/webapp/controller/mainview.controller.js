sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("main.controller.mainview", {
        onInit() {
            this.getOwnerComponent().getRouter().initialize();
        },
        onProjectSelected: function(oEvent){
            this._showObject(oEvent.getSource());
        },
        _showObject : function(oItem) {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Routeganttchart",
            {
                id: oItem.getBindingContext().getPath().substring("/Projects".length)
            }
            );
        }
    });
});