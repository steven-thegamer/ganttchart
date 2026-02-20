sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/core/routing/History",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/library",
    "sap/m/Input",
    "sap/m/Label",
    "sap/m/TextArea",
    "sap/m/DatePicker"
], (Controller, 
    MessageToast,
    History,
    Dialog, 
    Button,
    mobileLibrary,
    Input,
    Label,
    TextArea,
    DatePicker) => {
    "use strict";

    var ButtonType = mobileLibrary.ButtonType;
    var DialogType = mobileLibrary.DialogType;

    return Controller.extend("main.controller.ganttchart", {
        onInit() {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("Routeganttchart").attachPatternMatched(this._onObjectMatched, this);
            this.getView().byId("taskTable").bindElement("/Tasks");
        },
        _onObjectMatched: function (oEvent) {
            this.getView().bindElement("/Projects" + oEvent.getParameter("arguments").id);
            this.sProjectID = oEvent.getParameter("arguments").id;
        },
        onNavButtonPress : function() {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();
            if (sPreviousHash !== undefined){
                window.history.go(-1);
            }
            else {
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("Routemainview", {}, true);
            }
        },
        onAddTaskButtonPressed : function(oEvent){
            var oView = this.getView();
            if(!this.addTaskDialog){
                this.addTaskDialog = new Dialog({
                    type: DialogType.Message,
                    title: "Create New Task",
                    content: [
                        new Label({
                            text: "Task Name:",
                            labelFor: "taskNameInput"
                        }),
                        new Input({
                            id: "tasknameInput",
                            width:"100%",
                            liveChange : function(oEvent){
                                var sText = oEvent.getParameter("value");
                                this.addTaskDialog.getBeginButton().setEnabled(sText.length > 0);
                            }.bind(this)
                        }),
                        new Label({
                            text: "Task Description:",
                            labelFor: "taskdescInput"
                        }),
                        new TextArea({
                            id: "taskdescInput",
                            width:"100%",
                        }),
                        new Label({
                            text: "Start Date:",
                            labelFor: "startDatePicker"
                        }),
                        new DatePicker({
                            id:"startDatePicker"
                        }),
                        new Label({
                            text: "End Date:",
                            labelFor: "endDatePicker"
                        }),
                        new DatePicker({
                            id:"endDatePicker"
                        })
                    ],
					beginButton: new Button({
						type: ButtonType.Emphasized,
						text: "Add",
                        enabled : false,
						press: function () {
							var oModel = this.getView().getModel();
                            var oContext = oModel.bindContext("/Projects" + this.sProjectID + "/MainService.addNewTask(...)");
                            oContext.setParameter("taskName", this.addTaskDialog.getContent()[1].getValue());
                            oContext.setParameter("taskDescription", this.addTaskDialog.getContent()[3].getValue());
                            if(this.addTaskDialog.getContent()[5].getValue()) {
                                oContext.setParameter("taskStartDate", new Date(this.addTaskDialog.getContent()[5].getValue()).toISOString().split('T')[0]);
                            }
                            if(this.addTaskDialog.getContent()[7].getValue()) {
                                oContext.setParameter("taskEndDate", new Date(this.addTaskDialog.getContent()[7].getValue()).toISOString().split('T')[0]);
                            }
                            oContext.execute().then(function (oResult) {
                                var oListBinding = oModel.bindList("/Tasks");
                                var newTask = oContext.getBoundContext()?.getObject();
                                var newContext = oListBinding.create(newTask);
                                newContext.created().then(function () {
                                    MessageToast.show("New task created!");
                                    oView.byId("taskTable").getBinding().refresh();
                                }).catch(function (oError) {
                                    MessageToast.show("Error creating task: " + oError.message);
                                });
                            }).catch(function (oError) {
                                MessageToast.show("Error executing action: " + oError.message);
                            });
                            this.addTaskDialog.close();
                        }.bind(this)
					}),
					endButton: new Button({
						text: "Cancel",
						press: function () {
							this.addTaskDialog.close();
						}.bind(this)
					})
                });
            }
            this.addTaskDialog.open();
        },
    });
});