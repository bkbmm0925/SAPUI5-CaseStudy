sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController"
], function (
    BaseController
) {
    "use strict";

    return BaseController.extend("com.cs.employee.csnew.controller.auth.Login", {

        onLogin: function () {

            //1.read login model
            const oLoginModel = this.getModel("loginModel");

            //2.read users array
            const aUsers = this.getModel("loginModel").getProperty("/users") || [];


            //3.READ USER INPUT
            const sEmployeeId = oLoginModel.getProperty("/login/employeeId").trim();

            const sPassword = oLoginModel.getProperty("/login/password").trim();

            //4.validation for empty or not
            let bValid = true;

            bValid = this.validateRequired(this.byId("empId")) && bValid;
            bValid = this.validateRequired(this.byId("password")) && bValid;

            if (!bValid) {
                return;
            }

            //5.Find user search insides users[]
            const oUser = aUsers.find(function (oItem) {

                return oItem.employeeId === sEmployeeId &&
                    oItem.password === sPassword;

            });

            //6.invalid credentials
            if (!oUser) {

                this.showError("invalidCredentials");

                return;

            }

            //7. store loggedin user details in login model
            oLoginModel.setProperty("/currentUser", {

                employeeId: oUser.employeeId,
                employeeName: oUser.employeeName,
                role: oUser.role,
                department: oUser.department,
                designation: oUser.designation,
                companyEmail: oUser.companyEmail,
                managerId: oUser.managerId || "",
                managerName: oUser.managerName || "",
                initials: oUser.employeeName.split(" ").map(function (sName) {
                    return sName.charAt(0);
                }).join("")

            });

            //8. Logvin Success
            this.showSuccess("loginSuccess");

            // console.log(oLoginModel.getProperty("/currentUser"));

            //9. Navigate to workspace based on role
            switch (oUser.role) {

                case "HR":
                    this.getRouter().navTo("RouteHRWorkspace");
                    break;

                case "IT":
                    this.getRouter().navTo("RouteITWorkspace");
                    break;

                case "Manager":

                    this.getRouter().navTo("RouteManagerWorkspace");
                    break;

                case "Employee":
                    this.getRouter().navTo("RouteEmployeeWorkspace");
                    break;

                default:
                    this.showError("invalidCredentials");

            }

        }

    });

});