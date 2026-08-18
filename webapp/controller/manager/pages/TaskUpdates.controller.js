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
        "com.cs.employee.csnew.controller.manager.pages.TaskUpdates",
        {

            formatter: formatter,
            onInit: function () {

                this.getView().addEventDelegate({

                    onAfterShow: function () {

                        const sManagerId = this.getModel("loginModel")
                            .getProperty("/currentUser/employeeId");

                        const oBinding = this.byId("taskUpdateTable")
                            .getBinding("items");

                        if (oBinding) {

                            oBinding.filter([

                                new Filter({
                                    filters: [

                                        new Filter(
                                            "assignedBy",
                                            FilterOperator.EQ,
                                            sManagerId
                                        ),

                                        new Filter(
                                            "status",
                                            FilterOperator.EQ,
                                            "Pending Manager Review"
                                        )

                                    ],
                                    and: true
                                })

                            ]);

                        }

                    }.bind(this)

                });


            }, //shows only assigned tasks to the manager with status "Pending Manager Review"



            //==========================================================
            // Search Task
            //==========================================================

            onSearchTask: function (oEvent) {


                const sQuery =
                    oEvent.getParameter("newValue");



                this.filterTable(
                    this.byId("taskUpdateTable"),
                    sQuery,
                    [
                        "employeeId",
                        "taskName",
                        "status",
                        "employeeRemark"
                    ]
                );


            },



            //==========================================================
            // Refresh
            //==========================================================

            onRefresh: function () {


                this.byId("taskUpdateTable")
                    .getBinding("items")
                    .refresh();


            },



            //==========================================================
            // Review Task
            //==========================================================

            onReviewTask: function (oEvent) {


                const oTask =
                    oEvent.getSource()
                        .getBindingContext("taskModel")
                        .getObject();



                this.getModel("taskModel")
                    .setProperty(
                        "/selectedTask",
                        oTask
                    );



                this.openDialog(
                    "manager.TaskReview"
                );


            },


            //==========================================================
            // Approve Task Update
            //==========================================================

            onApproveTaskUpdate: function () {

                const oTaskModel = this.getModel("taskModel");

                const oSelectedTask = oTaskModel.getProperty(
                    "/selectedTask"
                );

                //=========================================
                // Update Status
                //=========================================

                if (oSelectedTask.progress >= 100) {

                    oTaskModel.setProperty(
                        "/selectedTask/status",
                        "Completed"
                    );

                } else {

                    oTaskModel.setProperty(
                        "/selectedTask/status",
                        "In Progress"
                    );

                }

                // Manager remark is optional on approval
                oTaskModel.setProperty(
                    "/selectedTask/managerRemark",
                    ""
                );

                //=========================================
                // Notify Employee
                //=========================================

                this.createEmployeeNotification(

                    oSelectedTask,

                    "Task Approved",

                    "Your task has been approved by Manager"

                );

                this.closeDialog(
                    "manager.TaskReview"
                );

                this.byId("taskUpdateTable")
                    .getBinding("items")
                    .refresh();

                this.showSuccess(
                    "taskApproved"
                );

            },


            //==========================================================
            // Reject Task Update
            //==========================================================

            onRejectTaskUpdate: function () {

                const oTaskModel = this.getModel("taskModel");

                const sRemark = oTaskModel.getProperty(
                    "/selectedTask/managerRemark"
                );

                if (!sRemark) {

                    this.showError(
                        "Please enter Manager Remark."
                    );

                    return;

                }

                const oSelectedTask = oTaskModel.getProperty(
                    "/selectedTask"
                );

                oTaskModel.setProperty(
                    "/selectedTask/status",
                    "Manager Rejected"
                );

                this.createEmployeeNotification(
                    oSelectedTask,
                    "Task Rejected",
                    "Manager requested changes for task"
                );

                this.closeDialog(
                    "manager.TaskReview"
                );

                this.byId("taskUpdateTable")
                    .getBinding("items")
                    .refresh();

                this.showSuccess(
                    "taskRejected"
                );

            },



            //==========================================================
            // Create Employee Notification
            //==========================================================

            createEmployeeNotification: function (
                oTask,
                sType,
                sMessage
            ) {


                const oNotificationModel =
                    this.getModel("notificationModel");



                const aNotifications =
                    oNotificationModel.getProperty(
                        "/notifications"
                    ) || [];



                aNotifications.push({


                    notificationId:
                        "N" + (aNotifications.length + 1),


                    receiverId:
                        oTask.employeeId,


                    senderId:
                        this.getModel("loginModel")
                            .getProperty(
                                "/currentUser/employeeId"
                            ),


                    type:
                        sType,


                    message:
                        sMessage
                        +
                        " : "
                        +
                        oTask.taskName,


                    read:
                        false,


                    createdOn:
                        new Date()
                            .toLocaleDateString()


                });



                oNotificationModel.setProperty(
                    "/notifications",
                    aNotifications
                );


            },

            //==========================================================
            // Close Task Review
            //==========================================================

            onCloseTaskReview: function () {

                this.closeDialog("manager.TaskReview");

            },


        }
    );


});