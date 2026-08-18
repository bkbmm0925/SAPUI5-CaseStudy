sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController",
    "com/cs/employee/csnew/formatter/formatter"
], function (BaseController, formatter) {

    "use strict";

    return BaseController.extend(
        "com.cs.employee.csnew.controller.hr.pages.Progress",
        {

            formatter: formatter,

            onInit: function () {

                this._oEmployeeModel = this.getModel("employeeModel");

            },

            //==========================================================
            // Search Progress
            //==========================================================

            onSearchProgress: function (oEvent) {

                const sQuery = oEvent.getParameter("newValue");

                this.filterTable(
                    this.byId("progressTable"),
                    sQuery,
                    [
                        "requestId",
                        "employeeName",
                        "currentStage",
                        "status"
                    ]
                );

            },

            //==========================================================
            // Refresh
            //==========================================================

            onRefresh: function () {

                this._oEmployeeModel.refresh(true);

                this.showSuccess("tableRefreshed");

            },

            //==========================================================
            // View Employee
            //==========================================================

            onViewEmployee: async function (oEvent) {

                const oEmployee = oEvent.getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this._oEmployeeModel.setProperty(
                    "/selectedEmployee",
                    Object.assign({}, oEmployee)
                );

                await this.openDialog("hr.ViewEmployeeDialog");

            },

            //==========================================================
            // Edit Employee
            //==========================================================

            onEditEmployee: async function (oEvent) {

                const oEmployee = oEvent.getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this._oEmployeeModel.setProperty(
                    "/selectedEmployee",
                    Object.assign({}, oEmployee)
                );

                await this.openDialog("hr.EditEmployeeDialog");

            },

            //==========================================================
            // Save Employee
            //==========================================================

            onSaveEmployee: function () {

                const oEmployee =
                    this._oEmployeeModel.getProperty("/selectedEmployee");

                const aEmployees =
                    this._oEmployeeModel.getProperty("/employees");

                const iIndex = aEmployees.findIndex(function (oItem) {

                    return oItem.requestId === oEmployee.requestId;

                });

                if (iIndex !== -1) {

                    aEmployees[iIndex] = Object.assign({}, oEmployee);

                    this._oEmployeeModel.setProperty(
                        "/employees",
                        aEmployees
                    );

                    this._oEmployeeModel.refresh(true);

                    this.closeDialog("hr.EditEmployeeDialog");

                    this.showSuccess("employeeUpdated");

                }

            },

            //==========================================================
            // Delete Employee
            //==========================================================

            onDeleteEmployee: async function (oEvent) {

                const oEmployee = oEvent.getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                this._oEmployeeModel.setProperty(
                    "/selectedEmployee",
                    oEmployee
                );

                await this.openDialog("hr.DeleteEmployeeDialog");

            },

            //==========================================================
            // Confirm Delete
            //==========================================================

            onConfirmDelete: function () {

                const aEmployees =
                    this._oEmployeeModel.getProperty("/employees") || [];

                const oSelected =
                    this._oEmployeeModel.getProperty("/selectedEmployee");

                const iIndex = aEmployees.findIndex(function (oEmployee) {

                    return oEmployee.requestId === oSelected.requestId;

                });

                if (iIndex !== -1) {

                    aEmployees.splice(iIndex, 1);

                    this._oEmployeeModel.setProperty(
                        "/employees",
                        aEmployees
                    );

                    this._oEmployeeModel.refresh(true);

                }

                this.closeDialog("hr.DeleteEmployeeDialog");

                this.showSuccess("employeeDeleted");

            },

            //==========================================================
            // Send To IT
            //==========================================================

            onSendToIT: function (oEvent) {

                const oContext =
                    oEvent.getSource().getBindingContext("employeeModel");

                const sPath = oContext.getPath();

                this._oEmployeeModel.setProperty(
                    sPath + "/status",
                    "IT In Progress"
                );

                this._oEmployeeModel.setProperty(
                    sPath + "/currentStage",
                    "IT"
                );

                this._oEmployeeModel.setProperty(
                    sPath + "/progress",
                    25
                );

                this._oEmployeeModel.refresh(true);

                this.showSuccess("sentToITSuccess");

            },

            //==========================================================
            // Close Dialog
            //==========================================================

            onCloseDialog: function () {

                this.closeDialog("hr.ViewEmployeeDialog");

                this.closeDialog("hr.EditEmployeeDialog");

                this.closeDialog("hr.DeleteEmployeeDialog");

            },


            //==========================================================
            // Update To Manager
            //==========================================================

            onUpdateToManager: function (oEvent) {

                const oEmployee = oEvent
                    .getSource()
                    .getBindingContext("employeeModel")
                    .getObject();

                oEmployee.status = "Pending Manager";
                oEmployee.currentStage = "Manager";
                oEmployee.progress = 75;

                // Clear previous manager remark
                oEmployee.remarks = "";

                this.getModel("employeeModel").refresh(true);

                this.showSuccess("sentToManager");

            },

        }

    );

});