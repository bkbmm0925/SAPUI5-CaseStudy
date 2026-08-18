sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController",
    "com/cs/employee/csnew/formatter/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (
    BaseController,
    formatter,
    Filter,
    FilterOperator
) {

    "use strict";


    return BaseController.extend(
        "com.cs.employee.csnew.controller.manager.pages.MyTeam",
        {

            formatter: formatter,

            //only approved emp appers

            onInit: function () {

                this.getView().addEventDelegate({

                    onAfterShow: function () {

                        const sManagerId = this.getModel("loginModel")
                            .getProperty("/currentUser/employeeId");

                        //==========================================================
                        // Filter My Team
                        //==========================================================

                        const oTeamBinding = this.byId("teamTable")
                            .getBinding("items");

                        if (oTeamBinding) {

                            oTeamBinding.filter([

                                new Filter({

                                    filters: [

                                        new Filter(
                                            "status",
                                            FilterOperator.EQ,
                                            "Manager Approved"
                                        ),

                                        new Filter(
                                            "managerId",
                                            FilterOperator.EQ,
                                            sManagerId
                                        )

                                    ],

                                    and: true

                                })

                            ]);

                        }

                        //==========================================================
                        // Filter Assigned Tasks
                        //==========================================================

                        const oTaskBinding = this.byId("assignedTaskTable")
                            .getBinding("items");

                        if (oTaskBinding) {

                            oTaskBinding.filter([

                                new Filter(
                                    "assignedBy",
                                    FilterOperator.EQ,
                                    sManagerId
                                )

                            ]);

                        }

                    }.bind(this)

                });

            }, //assignt ask table shjows only logged in manager tasks



            //==========================================================
            // Search Team
            //==========================================================

            onSearchTeam: function (oEvent) {


                const sQuery = oEvent
                    .getParameter("newValue");


                this.filterTable(
                    this.byId("teamTable"),
                    sQuery,
                    [
                        "employeeId",
                        "employeeName",
                        "department",
                        "designation",
                        "status"
                    ]
                );

                //each manger see their own employees



            },


            //==========================================================
            // Refresh
            //==========================================================

            onRefresh: function () {


                this.byId("teamTable")
                    .getBinding("items")
                    .refresh();


                this.byId("assignedTaskTable")
                    .getBinding("items")
                    .refresh();


            },


            //==========================================================
            // Open Assign Task Dialog
            //==========================================================

            onAssignTask: function (oEvent) {


                const oEmployee = oEvent
                    .getSource()
                    .getBindingContext("employeeModel")
                    .getObject();



                // this.getModel("employeeModel")
                //     .setProperty(
                //         "/selectedEmployee",
                //         oEmployee
                //     );

                this.getModel("employeeModel")
                    .setProperty(
                        "/selectedEmployee",
                        Object.assign({}, oEmployee)
                    );


                this.getModel("taskModel")
                    .setProperty("/newTask", {

                        taskId: "",
                        projectName: "",
                        taskName: "",
                        description: "",
                        priority: "",
                        startDate: "",
                        endDate: "",
                        employeeId: "",
                        employeeName: "",
                        managerId: "",
                        managerName: "",
                        assignedBy: "",
                        assignedOn: "",
                        status: "Assigned",
                        progress: 0,
                        employeeRemark: "",
                        managerRemark: ""

                    });


                this.openDialog(
                    "manager.AssignTask"
                );


            },


            //==========================================================
            // Confirm Assign Task
            //==========================================================

            onConfirmAssignTask: function () {

                const oTaskModel = this.getModel("taskModel");

                const oEmployeeModel = this.getModel("employeeModel");

                const oLoginModel = this.getModel("loginModel");

                const oNewTask = oTaskModel.getProperty("/newTask");

                const oEmployee = oEmployeeModel.getProperty("/selectedEmployee");

                const aTasks = oTaskModel.getProperty("/tasks") || [];

                //======================================================
                // Validation
                //======================================================

                if (
                    !oNewTask.projectName ||
                    !oNewTask.taskName ||
                    !oNewTask.priority ||
                    !oNewTask.startDate ||
                    !oNewTask.endDate
                ) {

                    this.showError(
                        "Please fill all required fields."
                    );

                    return;

                }

                //======================================================
                // Date Validation
                //======================================================

                const oToday = new Date();
                oToday.setHours(0, 0, 0, 0);

                const oStartDate = new Date(oNewTask.startDate);
                oStartDate.setHours(0, 0, 0, 0);

                const oEndDate = new Date(oNewTask.endDate);
                oEndDate.setHours(0, 0, 0, 0);

                if (oStartDate < oToday) {

                    this.showError(
                        "Start Date cannot be earlier than today."
                    );

                    return;

                }

                if (oEndDate < oStartDate) {

                    this.showError(
                        "End Date cannot be earlier than Start Date."
                    );

                    return;

                }

                //======================================================
                // Create Task
                //======================================================

                const oTask = {

                    taskId:
                        "TASK" + Date.now(),

                    projectName:
                        oNewTask.projectName,

                    taskName:
                        oNewTask.taskName,

                    description:
                        oNewTask.description,

                    priority:
                        oNewTask.priority,

                    startDate:
                        oNewTask.startDate,

                    endDate:
                        oNewTask.endDate,

                    employeeId:
                        oEmployee.employeeId,

                    employeeName:
                        oEmployee.employeeName,

                    managerId:
                        oEmployee.managerId,

                    managerName:
                        oEmployee.managerName,

                    assignedBy:
                        oLoginModel.getProperty("/currentUser/employeeId"),

                    assignedOn:
                        new Date().toLocaleDateString("en-GB"),

                    status:
                        "Assigned",

                    progress:
                        0,

                    employeeRemark:
                        "",

                    managerRemark:
                        ""

                };

                //======================================================
                // Save Task
                //======================================================

                aTasks.push(oTask);

                oTaskModel.setProperty(
                    "/tasks",
                    aTasks
                );

                const oBinding = this.byId("assignedTaskTable")
                    .getBinding("items");

                if (oBinding) {

                    oBinding.refresh();

                }

                //======================================================
                // Reset Form
                //======================================================

                oTaskModel.setProperty("/newTask", {

                    taskId: "",
                    projectName: "",
                    taskName: "",
                    description: "",
                    priority: "",
                    startDate: "",
                    endDate: "",
                    employeeId: "",
                    employeeName: "",
                    managerId: "",
                    managerName: "",
                    assignedBy: "",
                    assignedOn: "",
                    status: "Assigned",
                    progress: 0,
                    employeeRemark: "",
                    managerRemark: ""

                });

                this.closeDialog(
                    "manager.AssignTask"
                );

                this.showSuccess(
                    "taskAssigned"
                );

            },

            //==========================================================
            // Close Assign Dialog
            //==========================================================

            onCloseAssignTask: function () {


                this.closeDialog(
                    "manager.AssignTask"
                );


            },


            //==========================================================
            // View Employee Details
            //==========================================================

            onViewEmployeeDetails: function (oEvent) {

                const oEmployee = oEvent.getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this.getModel("employeeModel")
                    .setProperty(
                        "/selectedEmployee",
                        Object.assign({}, oEmployee)
                    );

                this.openDialog(
                    "manager.MgrViewEmployeeDetails"
                );

            },

            //==========================================================
            // Close Employee Details
            //==========================================================

            onCloseMGRViewEmployeeDialog: function () {

                this.closeDialog(
                    "manager.MgrViewEmployeeDetails"
                );

            },

            //==========================================================
            // View Task Details
            //==========================================================

            onViewTaskDetails: function (oEvent) {

                const oTask = oEvent.getSource()
                    .getBindingContext("taskModel")
                    .getObject();

                this.getModel("taskModel")
                    .setProperty(
                        "/selectedTask",
                        Object.assign({}, oTask)
                    );

                this.openDialog(
                    "manager.ViewTaskDetails"
                );

            },

            //==========================================================
            // Close Task Details
            //==========================================================

            onCloseViewTaskDetails: function () {

                this.closeDialog(
                    "manager.ViewTaskDetails"
                );

            },











        }
    );


});