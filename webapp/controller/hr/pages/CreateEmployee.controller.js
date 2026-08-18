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

    return BaseController.extend("com.cs.employee.csnew.controller.hr.pages.CreateEmployee", {

        formatter: formatter,
        /* =========================================================== */
        /* Initialization                                              */
        /* =========================================================== */

        onInit: function () {

            this._oEmployeeModel = this.getModel("employeeModel");
            this._oMasterModel = this.getModel("masterModel");

        },

        /* =========================================================== */
        /* State Change                                                */
        /* =======================CurrentStage/workflowStage==================================== */

        onStateChange: function (oEvent) {

            const sStateId = oEvent.getSource().getSelectedKey();

            this.byId("selDistrict")
                .getBinding("items")
                .filter([
                    new Filter(
                        "stateId",
                        FilterOperator.EQ,
                        sStateId
                    )
                ]);

            this.byId("selDistrict").setSelectedKey("");

        },

        /* =========================================================== */
        /* Department Change                                           */
        /* =========================================================== */

        onDepartmentChange: function (oEvent) {

            const sDepartmentId = oEvent.getSource().getSelectedKey();

            this.byId("selDesignation")
                .getBinding("items")
                .filter([
                    new Filter(
                        "departmentId",
                        FilterOperator.EQ,
                        sDepartmentId
                    )
                ]);

            this.byId("selDesignation").setSelectedKey("");

        },


        /* =========================================================== */
        /* Reset Form                                                  */
        /* =========================================================== */

        onReset: function () {

            this._oEmployeeModel.setProperty("/newEmployee", {

                requestId: "",
                employeeId: "",
                employeeName: "",
                personalEmail: "",
                companyEmail: "",
                password: "",
                phone: "",
                aadhaar: "",
                gender: "",
                dob: "",
                address: "",
                state: "",
                district: "",
                department: "",
                designation: "",
                managerId: "",
                managerName: "",
                joiningDate: "",
                employmentType: "",
                workMode: "",
                laptop: "",
                remarks: "",
                status: "Pending HR",
                currentStage: "HR",
                progress: 0

            });

            //======================================================
            // Clear Dependent Dropdown Filters
            //======================================================

            const oDistrictBinding = this.byId("selDistrict").getBinding("items");

            if (oDistrictBinding) {
                oDistrictBinding.filter([]);
            }

            const oDesignationBinding = this.byId("selDesignation").getBinding("items");

            if (oDesignationBinding) {
                oDesignationBinding.filter([]);
            }

            //======================================================
            // Reset All Validation States
            //======================================================

            this.resetValueStates([

                this.byId("inpEmployeeName"),
                this.byId("inpPersonalEmail"),
                this.byId("inpPhone"),
                this.byId("inpAadhaar"),

                this.byId("selGender"),
                this.byId("dpDOB"),

                this.byId("selState"),
                this.byId("selDistrict"),

                this.byId("selDepartment"),
                this.byId("selDesignation"),
                this.byId("selManager"),

                this.byId("dpJoiningDate"),

                this.byId("selEmploymentType"),
                this.byId("selWorkMode")

            ]);

        },


        /* =========================================================== */
        /* Add Employee                                                */
        /* =========================================================== */

        onAddEmployee: function () {


            console.log("Add Employee clicked");


            let bValid = true;


            bValid = this.validateRequired(this.byId("inpEmployeeName")) && bValid;
            bValid = this.validateName(this.byId("inpEmployeeName")) && bValid;
            bValid = this.validateRequired(this.byId("inpPersonalEmail")) && bValid;
            bValid = this.validateRequired(this.byId("inpPhone")) && bValid;
            bValid = this.validateRequired(this.byId("inpAadhaar")) && bValid;
            bValid = this.validateRequired(this.byId("selGender")) && bValid;
            bValid = this.validateRequired(this.byId("dpDOB")) && bValid;
            bValid = this.validateRequired(this.byId("selState")) && bValid;
            bValid = this.validateRequired(this.byId("selDistrict")) && bValid;
            bValid = this.validateRequired(this.byId("selDepartment")) && bValid;
            bValid = this.validateRequired(this.byId("selDesignation")) && bValid;
            bValid = this.validateRequired(this.byId("selManager")) && bValid;
            bValid = this.validateRequired(this.byId("dpJoiningDate")) && bValid;
            bValid = this.validateRequired(this.byId("selEmploymentType")) && bValid;
            bValid = this.validateRequired(this.byId("selWorkMode")) && bValid;


            bValid = this.validateEmail( this.byId("inpPersonalEmail")
            ) && bValid;


            bValid = this.validatePhone(this.byId("inpPhone")) && bValid;


            bValid = this.validateAadhaar(this.byId("inpAadhaar")) && bValid;



            if (!bValid) {

                console.log("Validation failed");
                return;

            }



            const oEmployee = structuredClone(
                this._oEmployeeModel.getProperty("/newEmployee")
            );

            const oManager = this._oMasterModel
                .getProperty("/managers")
                .find(function (oItem) {
                    return oItem.employeeId === oEmployee.managerId;
                });

            if (oManager) {
                oEmployee.managerName = oManager.employeeName;
            }



            // oEmployee.employeeId =
            //     "EMP" + Date.now();
            // oEmployee.employeeId = "";


            oEmployee.status =
                "Pending HR";


            oEmployee.currentStage =
                "HR";


            oEmployee.progress =
                10;


            oEmployee.createdDate =
                new Date().toLocaleDateString("en-GB");


            oEmployee.createdBy =
                this.getModel("loginModel")
                    .getProperty("/currentUser/employeeName");



            const aEmployees =
                this._oEmployeeModel.getProperty("/employees") || [];


            //======================================================
            // Generate Unique Temporary ID
            //======================================================

            let iMaxId = 0;

            aEmployees.forEach(function (oItem) {

                if (oItem.requestId && oItem.requestId.startsWith("TID")) {

                    const iNumber = parseInt(
                        oItem.requestId.replace("TID", ""),
                        10
                    );

                    if (iNumber > iMaxId) {
                        iMaxId = iNumber;
                    }

                }

            });

            oEmployee.requestId =
                "TID" + String(iMaxId + 1).padStart(3, "0");


            aEmployees.push(oEmployee);

            this._oEmployeeModel.setProperty(
                "/employees",
                aEmployees
            );

            this._oEmployeeModel.refresh(true);
            // Automatically clear the form
            this.onReset();

            this.showSuccess(
                "employeeCreated"
            );


        },




        /* =========================================================== */
        /* Search Employee                                             */
        /* =========================================================== */

        onSearchEmployee: function (oEvent) {

            const sQuery = oEvent.getParameter("newValue");

            this.filterTable(
                this.byId("employeeTable"),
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

        /* =========================================================== */
        /* Refresh Table                                               */
        /* =========================================================== */

        onRefresh: function () {

            this._oEmployeeModel.refresh(true);

            this.showSuccess("tableRefreshed");

        },




    });
});