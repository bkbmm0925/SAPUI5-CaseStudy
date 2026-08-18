sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "com/cs/employee/csnew/formatter/formatter"
], function (BaseController, Filter, FilterOperator, formatter) {

    "use strict";


    return BaseController.extend(
        "com.cs.employee.csnew.controller.it.pages.EmployeeOnboarding",
        {


            formatter: formatter,
            onInit: function () {

                const oBinding = this.byId("onboardingTable").getBinding("items");

                if (oBinding) {

                    oBinding.filter([
                        new sap.ui.model.Filter(
                            "currentStage",
                            sap.ui.model.FilterOperator.EQ,
                            "IT"
                        )
                    ]);

                }

            },


            //==========================================================
            // Search Employee
            //==========================================================

            onSearchEmployee: function (oEvent) {

                const sQuery = oEvent.getParameter("newValue");

                const oTable = this.byId("onboardingTable");
                const oBinding = oTable.getBinding("items");

                const aFilters = [
                    new Filter(
                        "currentStage",
                        FilterOperator.EQ,
                        "IT"
                    )
                ];

                if (sQuery) {

                    aFilters.push(
                        new Filter({
                            filters: [
                                new Filter("employeeId", FilterOperator.Contains, sQuery),
                                new Filter("employeeName", FilterOperator.Contains, sQuery),
                                new Filter("department", FilterOperator.Contains, sQuery),
                                new Filter("designation", FilterOperator.Contains, sQuery),
                                new Filter("status", FilterOperator.Contains, sQuery)
                            ],
                            and: false
                        })
                    );

                }

                oBinding.filter(aFilters);

            },


            //==========================================================
            // Refresh
            //==========================================================

            onRefresh: function () {

                this.byId("onboardingTable")
                    .getBinding("items")
                    .refresh();

            },



            //==========================================================
            // Assign Asset Button
            //==========================================================

            onAssignAsset: async function (oEvent) {

                const oEmployeeModel = this.getModel("employeeModel");

                const oEmployee = oEvent
                    .getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                oEmployeeModel.setProperty(
                    "/selectedEmployee",
                    oEmployee
                );

                const aEmployees =
                    oEmployeeModel.getProperty("/employees") || [];

                //======================================================
                // Generate Unique Employee ID
                //======================================================

                if (!oEmployee.employeeId) {

                    let iMaxId = 0;

                    aEmployees.forEach(function (oItem) {

                        if (
                            oItem.employeeId &&
                            oItem.employeeId.startsWith("EMP")
                        ) {

                            const iNumber = parseInt(
                                oItem.employeeId.replace("EMP", ""),
                                10
                            );

                            if (iNumber > iMaxId) {
                                iMaxId = iNumber;
                            }

                        }

                    });

                    oEmployee.employeeId =
                        "EMP" + String(iMaxId + 1).padStart(3, "0");

                }

                //======================================================
                // Generate Company Email
                //======================================================

                if (!oEmployee.companyEmail) {

                    oEmployee.companyEmail =
                        oEmployee.employeeName
                            .trim()
                            .toLowerCase()
                            .replace(/\s+/g, ".") +
                        "@maventic.com";

                }

                //======================================================
                // Generate Temporary Password
                //======================================================

                if (!oEmployee.password) {

                    oEmployee.password =
                        "Temp@" +
                        oEmployee.employeeId.replace("EMP", "");

                }

                oEmployeeModel.refresh(true);

                const oDialog = await this.loadFragment(
                    "it.AssignITDetails"
                );

                oDialog.open();

            },

            //==========================================================
            // Close IT Dialog
            //==========================================================

            onCloseITDialog: function () {

                this.closeDialog("it.AssignITDetails");

            },

            //==========================================================
            // Save IT Setup
            //==========================================================

            onSaveITSetup: function () {

                const oEmployeeModel = this.getModel("employeeModel");
                const oLoginModel = this.getModel("loginModel");

                const oEmployee = oEmployeeModel.getProperty("/selectedEmployee");



                //==================================================
                // Validatio IT setup
                //==================================================

                if (!oEmployee.laptop) {

                    this.showWarning("requiredField");
                    return;

                }

                if (!oEmployee.companyEmail || !oEmployee.companyEmail.trim()) {

                    this.showWarning("requiredField");
                    return;

                }

                if (!oEmployee.password || !oEmployee.password.trim()) {

                    this.showWarning("requiredField");
                    return;

                }




                const aEmployees = oEmployeeModel.getProperty("/employees") || [];

                if (!oEmployee.employeeId) {

                    let iMax = 0;

                    aEmployees.forEach(function (oItem) {

                        if (oItem.employeeId &&
                            oItem.employeeId.startsWith("EMP")) {

                            const iNo = parseInt(
                                oItem.employeeId.replace("EMP", ""),
                                10
                            );

                            if (iNo > iMax) {
                                iMax = iNo;
                            }

                        }

                    });

                    const sNo = String(iMax + 1).padStart(3, "0");

                    oEmployee.employeeId = "EMP" + sNo;

                }

                if (!oEmployee.companyEmail) {

                    oEmployee.companyEmail =
                        oEmployee.employeeName
                            .trim()
                            .toLowerCase()
                            .replace(/\s+/g, ".") +
                        "@maventic.com";

                }

                if (!oEmployee.password) {

                    oEmployee.password =
                        "Temp@" +
                        oEmployee.employeeId.replace("EMP", "");

                }

                oEmployee.assetStatus = "Assigned";
                oEmployee.status = "IT Approved";
                oEmployee.progress = 50;

                //==================================================
                // Create Login User
                //==================================================

                const aUsers = oLoginModel.getProperty("/users") || [];

                const bExists = aUsers.some(function (oUser) {
                    return oUser.employeeId === oEmployee.employeeId;
                });

                if (!bExists) {

                    aUsers.push({

                        employeeId: oEmployee.employeeId,
                        password: oEmployee.password,

                        employeeName: oEmployee.employeeName,

                        role: "Employee",

                        department: oEmployee.department,

                        designation: oEmployee.designation,

                        companyEmail: oEmployee.companyEmail,

                        managerId: oEmployee.managerId,

                        managerName: oEmployee.managerName

                    });

                    oLoginModel.setProperty("/users", aUsers);

                }

                oEmployeeModel.refresh(true);

                this.showSuccess("employeeUpdated");

            },

            //==========================================================
            // Send To Manager
            //==========================================================

            onSendToManager: function () {

                const oEmployeeModel = this.getModel("employeeModel");

                const oEmployee = oEmployeeModel.getProperty("/selectedEmployee");

                //======================================================
                // Validation
                //======================================================

                if (
                    !oEmployee.laptop ||
                    !oEmployee.companyEmail ||
                    !oEmployee.password
                ) {

                    this.showWarning("requiredField");

                    return;

                }

                // // IT setup must be saved first

                // if (oEmployee.status !== "IT Approved") {

                //     this.showWarning("Please click Save & Assign before sending to Manager.");

                //     return;

                // }

                //======================================================
                // Update Workflow
                //======================================================

                const aEmployees = oEmployeeModel.getProperty("/employees");

                const iIndex = aEmployees.findIndex(function (oItem) {

                    return oItem.requestId === oEmployee.requestId;

                });

                if (iIndex !== -1) {

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/currentStage",
                        "Manager"
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/status",
                        "Pending Manager"
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/progress",
                        75
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/workflowStage",
                        "Manager"
                    );

                    oEmployeeModel.setProperty(
                        "/employees/" + iIndex + "/remarks",
                        ""
                    );

                }

                oEmployeeModel.refresh(true);

                this.closeDialog("it.AssignITDetails");

                this.showSuccess("sentToManager");

            },


            //==========================================================
            // Approve Employee from IT
            //==========================================================

            onApproveEmployee: function (oEvent) {

                const oEmployee = oEvent
                    .getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                oEmployee.status = "IT Approved";
                oEmployee.currentStage = "IT";
                oEmployee.progress = 50;

                //==============================================
                // Clear previous rejection remarks
                //==============================================

                oEmployee.remarks = "";

                this.getModel("employeeModel").refresh(true);

                this.showSuccess("employeeUpdated");

            },


            //==========================================================
            // Reject Employee to IT
            //==========================================================

            onRejectEmployee: async function (oEvent) {

                const oEmployee = oEvent
                    .getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this.getModel("employeeModel")
                    .setProperty("/selectedEmployee", oEmployee);

                await this.openDialog("it.RejectDialog");

            },

            //==========================================================
            // Confirm Reject to IT
            //==========================================================

            onConfirmReject: function () {

                const oEmployeeModel = this.getModel("employeeModel");

                const oEmployee =
                    oEmployeeModel.getProperty("/selectedEmployee");

                const sRemark = this.byId("itRejectRemark")
                    .getValue()
                    .trim();

                if (!sRemark) {

                    this.showWarning("requiredField");
                    return;

                }

                oEmployee.status = "IT Rejected";

                oEmployee.currentStage = "HR";

                oEmployee.progress = 0;

                oEmployee.remarks = "IT: " + sRemark;

                oEmployeeModel.refresh(true);

                this.closeDialog("it.RejectDialog");

                this.byId("itRejectRemark").setValue("");

                this.showSuccess("employeeUpdated");

            },

            //==========================================================
            // Close Reject Dialog
            //==========================================================

            onCloseRejectDialog: function () {

                this.closeDialog("it.RejectDialog");

                this.byId("itRejectRemark").setValue("");

            },




            //==========================================================
            // View Employee
            //==========================================================

            onViewEmployee: async function (oEvent) {

                const oEmployee = oEvent
                    .getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this.getModel("employeeModel").setProperty(
                    "/selectedEmployee",
                    oEmployee
                );

                await this.openDialog("it.itViewEmployeeDialog");

            },

            //==========================================================
            // Close View Dialog
            //==========================================================

            onITViewCloseDialog: function () {

                this.closeDialog("it.itViewEmployeeDialog");

            },





        }
    );


});