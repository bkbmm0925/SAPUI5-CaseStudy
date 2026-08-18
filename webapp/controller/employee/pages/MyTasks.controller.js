sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "com/cs/employee/csnew/formatter/formatter"
], function (
    BaseController,
    Filter,
    FilterOperator,
    formatter
) {

    "use strict";


    return BaseController.extend(
        "com.cs.employee.csnew.controller.employee.pages.MyTasks",
        {
            formatter: formatter,

            onInit: function () {

                this.getView().addEventDelegate({

                    onAfterShow: function () {

                        const sEmployeeId = this.getModel("loginModel")
                            .getProperty("/currentUser/employeeId");

                        const oBinding = this.byId("employeeTaskTable")
                            .getBinding("items");

                        if (oBinding) {

                            oBinding.filter([

                                new Filter(
                                    "employeeId",
                                    FilterOperator.EQ,
                                    sEmployeeId
                                )

                            ]);

                        }

                    }.bind(this)

                });

            },

            //==========================================================
            // Search Tasks
            //==========================================================

            onSearchTask: function (oEvent) {


                const sQuery = oEvent
                    .getParameter("newValue");


                this.filterTable(
                    this.byId("employeeTaskTable"),
                    sQuery,
                    [
                        "taskId",
                        "projectName",
                        "taskName",
                        "priority",
                        "status"
                    ]
                );


            },


            //==========================================================
            // Refresh
            //==========================================================

            onRefresh: function () {


                this.byId("employeeTaskTable")
                    .getBinding("items")
                    .refresh();


            },


            //==========================================================
            // Open Update Task Dialog
            //==========================================================

            onUpdateTask: function (oEvent) {


                const oTask = oEvent
                    .getSource()
                    .getBindingContext("taskModel")
                    .getObject();



                this.getModel("taskModel")
                    .setProperty(
                        "/selectedTask",
                        oTask
                    );


                this.openDialog(
                    "employee.UpdateTask"
                );


            },


            //==========================================================
            // Submit Task Update
            //==========================================================

            onSubmitTaskUpdate: function () {


                const oTaskModel = this.getModel(
                    "taskModel"
                );


                const oSelectedTask =
                    oTaskModel.getProperty(
                        "/selectedTask"
                    );

                const sRemark = oSelectedTask.employeeRemark;

                if (!sRemark) {

                    this.showError(
                        "Please enter your task update."
                    );

                    return;

                }

                //=============================================
                // Update Task Status
                //=============================================

                oSelectedTask.status = "Pending Manager Review";
                oSelectedTask.managerRemark = "";
                // oSelectedTask.lastUpdated = new Date().toLocaleString("en-GB");



                const aTasks =
                    oTaskModel.getProperty(
                        "/tasks"
                    );



                const iIndex = aTasks.findIndex(function (oTask) {

                    return oTask.taskId === oSelectedTask.taskId;

                });



                if (iIndex !== -1) {


                    aTasks[iIndex] = oSelectedTask;


                    oTaskModel.setProperty(
                        "/tasks",
                        aTasks
                    );


                }



                //==========================================================
                // Create Manager Notification
                //==========================================================


                const oNotificationModel =
                    this.getModel("notificationModel");


                const aNotifications =
                    oNotificationModel.getProperty("/notifications") || [];



                aNotifications.push({

                    notificationId:
                        "N" + (aNotifications.length + 1),


                    receiverId:
                        oSelectedTask.assignedBy,


                    senderId:
                        this.getModel("loginModel")
                            .getProperty("/currentUser/employeeId"),


                    type:
                        "Task Update",


                    message:
                        this.getModel("loginModel")
                            .getProperty("/currentUser/employeeName")
                        +
                        " updated task "
                        +
                        oSelectedTask.taskName,


                    read:
                        false,


                    createdOn:
                        new Date().toLocaleDateString()

                });



                oNotificationModel.setProperty(
                    "/notifications",
                    aNotifications
                );



                this.closeDialog(
                    "employee.UpdateTask"
                );


                this.showSuccess(
                    "taskUpdated"
                );

                this.byId("employeeTaskTable")
                    .getBinding("items")
                    .refresh();


            },




            //==========================================================
            // Close Dialog
            //==========================================================

            onCloseUpdateTask: function () {


                this.closeDialog(
                    "employee.UpdateTask"
                );


            }


        }
    );


});