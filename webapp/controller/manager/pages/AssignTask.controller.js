sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController"
], function (BaseController) {

    "use strict";


    return BaseController.extend(
        "com.cs.employee.csnew.controller.manager.pages.AssignTask",
        {


            onInit: function () {

                const sManagerId =
                    this.getModel("loginModel")
                        .getProperty(
                            "/currentUser/employeeId"
                        );


                const oEmployeeBinding =
                    this.byId("employeeSelect")
                        .getBinding("items");


                if (oEmployeeBinding) {


                    oEmployeeBinding.filter([

                        new Filter(
                            "managerId",
                            FilterOperator.EQ,
                            sManagerId
                        )

                    ]);


                }


            },


            //==========================================================
            // Assign Task
            //==========================================================

            onAssignTask: function () {


                const oTaskModel =
                    this.getModel("taskModel");


                const oNotificationModel =
                    this.getModel("notificationModel");


                const oLoginModel =
                    this.getModel("loginModel");



                const oNewTask =
                    oTaskModel.getProperty(
                        "/newTask"
                    );



                const aTasks =
                    oTaskModel.getProperty(
                        "/tasks"
                    ) || [];



                if (!oNewTask.employeeId ||
                    !oNewTask.taskName) {


                    this.showError(
                        "Please select employee and enter task name"
                    );


                    return;

                }



                // Generate Task ID

                oNewTask.taskId =
                    "TASK" + String(
                        aTasks.length + 1
                    ).padStart(3, "0");



                // Manager details

                oNewTask.assignedBy =
                    oLoginModel.getProperty(
                        "/currentUser/employeeId"
                    );


                oNewTask.assignedOn =
                    new Date()
                        .toLocaleDateString();



                oNewTask.status =
                    "Assigned";


                oNewTask.progress =
                    0;



                aTasks.push(
                    Object.assign({}, oNewTask)
                );



                oTaskModel.setProperty(
                    "/tasks",
                    aTasks
                );



                //==================================================
                // Employee Notification
                //==================================================


                const aNotifications =
                    oNotificationModel.getProperty(
                        "/notifications"
                    ) || [];



                aNotifications.push({


                    notificationId:
                        "N" +
                        String(
                            aNotifications.length + 1
                        ).padStart(3, "0"),



                    receiverId:
                        oNewTask.employeeId,



                    senderId:
                        oNewTask.assignedBy,



                    type:
                        "New Task",



                    message:
                        "New task assigned: "
                        +
                        oNewTask.taskName,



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



                // Clear form

                oTaskModel.setProperty(
                    "/newTask",
                    {

                        taskId: "",

                        employeeId: "",

                        employeeName: "",

                        projectName: "",

                        taskName: "",

                        description: "",

                        priority: "Medium",

                        startDate: "",

                        endDate: "",

                        status: "Assigned",

                        progress: 0,

                        employeeRemark: "",

                        managerRemark: "",

                        assignedBy: "",

                        assignedOn: ""

                    }
                );



                this.showSuccess(
                    "taskAssigned"
                );


            },

            //==========================================================
            // Employee Selection Change
            //==========================================================

            onEmployeeChange: function (oEvent) {

                const oSelectedItem =
                    oEvent.getParameter("selectedItem");


                this.getModel("taskModel")
                    .setProperty(
                        "/newTask/employeeId",
                        oSelectedItem.getKey()
                    );


                this.getModel("taskModel")
                    .setProperty(
                        "/newTask/employeeName",
                        oSelectedItem.getText()
                    );

            }


        }
    );


});