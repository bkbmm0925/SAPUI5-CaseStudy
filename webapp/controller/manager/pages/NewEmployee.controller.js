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
        "com.cs.employee.csnew.controller.manager.pages.NewEmployee",
        {
            formatter: formatter,




            onInit: function () {

                this.getView().addEventDelegate({

                    onAfterShow: function () {

                        const sManagerId = this.getModel("loginModel")
                            .getProperty("/currentUser/employeeId");

                        const oBinding = this.byId("newEmployeeTable")
                            .getBinding("items");

                        if (oBinding) {

                            const oFilter = new Filter({

                                filters: [

                                    new Filter(
                                        "managerId",
                                        FilterOperator.EQ,
                                        sManagerId
                                    ),

                                    new Filter({

                                        filters: [

                                            new Filter(
                                                "status",
                                                FilterOperator.EQ,
                                                "Pending Manager"
                                            ),

                                            new Filter(
                                                "status",
                                                FilterOperator.EQ,
                                                "Manager Rejected HR"
                                            ),

                                            new Filter(
                                                "status",
                                                FilterOperator.EQ,
                                                "Manager Rejected IT"
                                            )

                                        ],

                                        and: false

                                    })

                                ],

                                and: true

                            });

                            oBinding.filter([oFilter]);

                        }

                    }.bind(this)

                });

            },

            //==========================================================
            // Search Employee
            //==========================================================

            onSearchEmployee: function (oEvent) {

                const sQuery = oEvent.getParameter("newValue");


                this.filterTable(
                    this.byId("newEmployeeTable"),
                    sQuery,
                    [
                        "employeeId",
                        "employeeName",
                        "department",
                        "designation",
                        "status"
                    ]
                );

            },


            //==========================================================
            // Refresh
            //==========================================================

            onRefresh: function () {

                const sManagerId = this.getModel("loginModel")
                    .getProperty("/currentUser/employeeId");

                const oBinding = this.byId("newEmployeeTable")
                    .getBinding("items");

                if (oBinding) {

                    const oFilter = new Filter({

                        filters: [

                            new Filter(
                                "managerId",
                                FilterOperator.EQ,
                                sManagerId
                            ),

                            new Filter({

                                filters: [

                                    new Filter(
                                        "status",
                                        FilterOperator.EQ,
                                        "Pending Manager"
                                    ),

                                    new Filter(
                                        "status",
                                        FilterOperator.EQ,
                                        "Manager Rejected HR"
                                    ),

                                    new Filter(
                                        "status",
                                        FilterOperator.EQ,
                                        "Manager Rejected IT"
                                    )

                                ],

                                and: false

                            })

                        ],

                        and: true

                    });

                    oBinding.filter([oFilter]);

                }

            },



            //==========================================================
            // Open Dialogs
            //==========================================================

            //==========================================================
            // Open Reject Dialog
            //==========================================================

            onOpenRejectDialog: async function (oEvent) {

                const oEmployee = oEvent.getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this.getModel("employeeModel")
                    .setProperty(
                        "/selectedEmployee",
                        Object.assign({}, oEmployee)
                    );

                await this.openDialog(
                    "manager.RejectEmployee"
                );

            },


            //==========================================================
            // View MGR Employee
            //==========================================================

            onViewMGREmployee: async function (oEvent) {

                const oEmployee = oEvent
                    .getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this.getModel("employeeModel")
                    .setProperty(
                        "/selectedEmployee",
                        Object.assign({}, oEmployee)
                    );

                await this.openDialog(
                    "manager.MgrViewEmployeeDetails"
                );

            },








            // Approve Flow++++++++++++++++++++++++++++++++++++++++++++

            //==========================================================
            // Approve Employee
            //==========================================================

            onApproveEmployee: function (oEvent) {

                const oEmployee = oEvent.getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                const oEmployeeModel = this.getModel("employeeModel");
                const oLoginModel = this.getModel("loginModel");

                const aEmployees = oEmployeeModel.getProperty("/employees") || [];

                const iIndex = aEmployees.findIndex(function (oItem) {
                    return oItem.requestId === oEmployee.requestId;
                });

                if (iIndex === -1) {
                    return;
                }

                //=========================================
                // Update Employee Workflow
                //=========================================

                aEmployees[iIndex].status = "Manager Approved";
                aEmployees[iIndex].currentStage = "Task Assignment";
                aEmployees[iIndex].progress = 100;
                aEmployees[iIndex].remarks = "Approved by Manager";
                aEmployees[iIndex].rejectRemark = "";
                aEmployees[iIndex].revalidateBy = "";

                oEmployeeModel.setProperty("/employees", aEmployees);

                oEmployeeModel.setProperty(
                    "/selectedEmployee",
                    Object.assign({}, aEmployees[iIndex])
                );

                //=========================================
                // Create Login User
                //=========================================

                const aUsers = oLoginModel.getProperty("/users") || [];

                const bExists = aUsers.some(function (oUser) {
                    return oUser.employeeId === aEmployees[iIndex].employeeId;
                });

                if (!bExists) {

                    aUsers.push({

                        employeeId: aEmployees[iIndex].employeeId,
                        password: aEmployees[iIndex].password,
                        employeeName: aEmployees[iIndex].employeeName,
                        role: "Employee",
                        department: aEmployees[iIndex].department,
                        designation: aEmployees[iIndex].designation,
                        companyEmail: aEmployees[iIndex].companyEmail,
                        managerId: aEmployees[iIndex].managerId,
                        managerName: aEmployees[iIndex].managerName

                    });

                    oLoginModel.setProperty("/users", aUsers);

                }

                const oBinding = this.byId("newEmployeeTable")
                    .getBinding("items");

                if (oBinding) {

                    oBinding.refresh();
                    oBinding.filter(oBinding.aFilters);

                }

                this.showSuccess("employeeApproved");

            },




            //==========================================================
            // Confirm Reject
            //==========================================================

            onConfirmReject: function () {

                const oEmployeeModel = this.getModel("employeeModel");

                const sTarget = oEmployeeModel.getProperty(
                    "/selectedEmployee/revalidateBy"
                );

                const sRemark = oEmployeeModel.getProperty(
                    "/selectedEmployee/rejectRemark"
                );

                if (!sTarget) {

                    this.showError("Select HR or IT.");

                    return;

                }

                if (!sRemark) {

                    this.showError("Enter rejection remark.");

                    return;

                }

                const oEmployee = oEmployeeModel.getProperty(
                    "/selectedEmployee"
                );

                const aEmployees = oEmployeeModel.getProperty(
                    "/employees"
                );

                const iIndex = aEmployees.findIndex(function (oItem) {
                    return oItem.requestId === oEmployee.requestId;
                });//pos of selected emp in employees index emp001,emp002...
                ``
                if (iIndex !== -1) { //if emp exist

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/status",
                        sTarget === "IT"
                            ? "Manager Rejected IT"
                            : "Manager Rejected HR"
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/currentStage",
                        sTarget === "IT" 
                            ? "IT Revalidation"
                            : "HR Revalidation"
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/progress",
                        75
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/remarks",
                        "MGR: " + sRemark
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/rejectRemark",
                        ""
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/revalidateBy",
                        ""
                    );

                }

                this.closeDialog(
                    "manager.RejectEmployee"
                );

                const oBinding = this.byId("newEmployeeTable")
                    .getBinding("items");

                if (oBinding) {

                    oBinding.filter(oBinding.aFilters);
                    oBinding.refresh();

                }

                this.showSuccess(
                    "employeeRejected"
                );

            },



            //==========================================================
            // Close Reject Dialog
            //==========================================================

            onCloseRejectDialog: function () {

                this.closeDialog(
                    "manager.RejectEmployee"
                );

            },



            //==========================================================
            // Close MGR View Employee Dialog
            //==========================================================

            onCloseMGRViewEmployeeDialog: function () {

                this.closeDialog(
                    "manager.MgrViewEmployeeDetails"
                );

            },




        }
    );


});