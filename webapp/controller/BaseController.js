sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/ui/core/Fragment",
    "sap/ui/core/Core",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (
    Controller,
    UIComponent,
    Fragment,
    Core,
    MessageToast,
    MessageBox,
    Filter,
    FilterOperator
) {
    "use strict";

    return Controller.extend("com.cs.employee.csnew.controller.BaseController", {

        /* =========================================================== */
        /* Router & Models                                             */
        /* =========================================================== */

        getRouter: function () {
            return UIComponent.getRouterFor(this);
        },

        //this.getRouter().navTo("RouteLogin");
        //UIComponent.getRouterFor(this).navTo("RouteLogin");

        getModel: function (sModelName) {
            return this.getOwnerComponent().getModel(sModelName);
        },

        //this.getOwnerComponent().getModel("employeeModel");
        //this.getModel("employeeModel");

        setModel: function (oModel, sModelName) {
            return this.getOwnerComponent().setModel(oModel, sModelName);
        },

        //this.getModel("testModel");

        getResourceBundle: function () {
            return this.getOwnerComponent()
                .getModel("i18n")
                .getResourceBundle();
        },
        //this.getOwnerComponent().getModel("i18n").getResourceBundle().getText("employeeCreated");
        //this.getResourceBundle().getText("employeeCreated");

        /* =========================================================== */
        /* Message Helpers                                             */
        /* =========================================================== */

        showSuccess: function (sKey) {
            MessageToast.show(
                this.getResourceBundle().getText(sKey)
            );
        },

        // MessageToast.show(
        //     this.getResourceBundle().getText("employeeCreated")
        // );

        //this.showSuccess("employeeCreated");



        showError: function (sKey) {
            MessageBox.error(
                this.getResourceBundle().getText(sKey)
            );
        },

        showWarning: function (sKey) {
            MessageBox.warning(
                this.getResourceBundle().getText(sKey)
            );
        },

        showInformation: function (sKey) {
            MessageBox.information(
                this.getResourceBundle().getText(sKey)
            );
        },

        showConfirm: function (sKey, fnCallback) {

            MessageBox.confirm(
                this.getResourceBundle().getText(sKey), {

                actions: [
                    MessageBox.Action.OK,
                    MessageBox.Action.CANCEL
                ],

                emphasizedAction: MessageBox.Action.OK,

                onClose: function (sAction) {

                    if (
                        sAction === MessageBox.Action.OK &&
                        typeof fnCallback === "function"
                    ) {
                        fnCallback();
                    }

                }

            }
            );

        },



        /* =========================================================== */
        /* Fragment Loader                                             */
        /* =========================================================== */

        loadFragment: async function (sFragmentName) {

            this._mDialogs = this._mDialogs || {};

            if (!this._mDialogs[sFragmentName]) {

                this._mDialogs[sFragmentName] = await Fragment.load({
                    id: this.getView().getId(),
                    name: "com.cs.employee.csnew.fragment." + sFragmentName,
                    controller: this
                });

                this.getView().addDependent(
                    this._mDialogs[sFragmentName]
                );

            }

            return this._mDialogs[sFragmentName];

        },

        openDialog: async function (sFragmentName) {

            const oDialog = await this.loadFragment(sFragmentName);

            oDialog.open();

        },

        closeDialog: function (sFragmentName) {

            if (this._mDialogs && this._mDialogs[sFragmentName]) {

                this._mDialogs[sFragmentName].close();

            }

        },



        /* =========================================================== */
        /* Validation                                                  */
        /* =========================================================== */

        validateRequired: function (oControl, sKey = "requiredField") {

            let vValue = ""; //stores the value of the control to be validated

            if (!oControl) { //if undefied or null, return false
                return false;
            }

            if (
                oControl.isA("sap.m.Input") ||
                oControl.isA("sap.m.TextArea")
            ) {

                vValue = oControl.getValue().trim();

            } else if (oControl.isA("sap.m.DatePicker")) {

                vValue = oControl.getDateValue();

            } else if (oControl.isA("sap.m.Select")) {

                vValue = oControl.getSelectedKey();

            } else if (oControl.isA("sap.m.ComboBox")) {

                vValue = oControl.getSelectedKey();

            }

            if (!vValue) {

                oControl.setValueState("Error");
                oControl.setValueStateText(
                    this.getResourceBundle().getText(sKey)
                );

                return false;
            }

            oControl.setValueState("None");
            return true;

        },

        validateName: function (oInput) {

            const sName = oInput.getValue().trim();

            const bValid = /^[A-Za-z ]{3,}$/.test(sName);

            if (!bValid) {

                oInput.setValueState("Error");

                oInput.setValueStateText(
                    this.getResourceBundle().getText("invalidName")
                );

                return false;
            }

            oInput.setValueState("None");

            return true;

        },

        validateEmail: function (oInput) {

            const sEmail = oInput.getValue().trim();

            const bValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sEmail);

            if (!bValid) {

                oInput.setValueState("Error");
                oInput.setValueStateText(
                    this.getResourceBundle().getText("invalidEmail")
                );

                return false;
            }

            oInput.setValueState("None");
            return true;

        },

        validateEmployeeId: function (oInput) {

            const bValid = /^[A-Za-z0-9]+$/.test(
                oInput.getValue().trim()
            );

            if (!bValid) {

                oInput.setValueState("Error");
                oInput.setValueStateText(
                    this.getResourceBundle().getText("invalidEmployeeId")
                );

                return false;

            }

            oInput.setValueState("None");

            return true;

        },

        validatePhone: function (oInput) {

            const bValid = /^[0-9]{10}$/.test(
                oInput.getValue().trim()
            );

            if (!bValid) {

                oInput.setValueState("Error");
                oInput.setValueStateText(
                    this.getResourceBundle().getText("invalidPhone")
                );

                return false;

            }

            oInput.setValueState("None");

            return true;

        },

        validateAadhaar: function (oInput) {

            const bValid = /^[0-9]{12}$/.test(
                oInput.getValue().trim()
            );

            if (!bValid) {

                oInput.setValueState("Error");
                oInput.setValueStateText(
                    this.getResourceBundle().getText("invalidAadhaar")
                );

                return false;

            }

            oInput.setValueState("None");

            return true;

        },

        validateForm: function (aControls) {

            let bValid = true;

            aControls.forEach(function (oControl) { //loop thorugh every control eg empName, email, mobile, dept

                if (!this.validateRequired(oControl)) {
                    bValid = false;
                }

            }.bind(this));

            return bValid;

        },

        resetValueStates: function (aControls) {

            aControls.forEach(function (oControl) {

                if (oControl) {

                    oControl.setValueState("None");

                }

            });

        },

        /* =========================================================== */
        /* Search Helper                                               */
        /* =========================================================== */

        // filterTable: function (oTable, sQuery, aFields) {

        //     const oBinding = oTable.getBinding("items");

        //     if (!oBinding) {
        //         return;
        //     }

        //     if (!sQuery) {

        //         oBinding.filter([]);

        //         return;

        //     }

        //     const aFilters = aFields.map(function (sField) {

        //         return new Filter(
        //             sField,
        //             FilterOperator.Contains,
        //             sQuery
        //         );

        //     });

        //     oBinding.filter(new Filter({
        //         filters: aFilters,
        //         and: false
        //     }));

        // },

        filterTable: function (oTable, sQuery, aFields) {

            const oBinding = oTable.getBinding("items");

            if (!oBinding) {
                return;
            }

            const sSearch = sQuery.trim();

            const aApplicationFilters = oBinding.aApplicationFilters || [];

            if (!sSearch) {

                oBinding.filter(aApplicationFilters);

                return;

            }


            

            const aSearchFilters = aFields.map(function (sField) {

                return new Filter(
                    sField,
                    FilterOperator.Contains,
                    sSearch
                );

            });

            const oSearchFilter = new Filter({
                filters: aSearchFilters,
                and: false
            });

            oBinding.filter([
                ...aApplicationFilters,
                oSearchFilter
            ]);

        },

        /* =========================================================== */
        /* Theme                                                       */
        /* =========================================================== */

        onToggleTheme: function () {

            const sTheme = Core.getConfiguration().getTheme(); //to get current theme

            Core.applyTheme(
                sTheme === "sap_horizon"
                    ? "sap_horizon_dark"
                    : "sap_horizon"
            );

        },

        // ++++++++++++++++++++++++++++++++++++++++++++++++++++
        // Logout Fragment Dialog
        // Open, Confirm Logout, Close
        // ++++++++++++++++++++++++++++++++++++++++++++++++++++

        openLogoutDialog: async function () {

            if (!this._oLogoutDialog) {

                this._oLogoutDialog = await Fragment.load({

                    id: this.getView().getId(),

                    name: "com.cs.employee.csnew.fragment.common.LogoutDialog",

                    controller: this //connects to current controller

                });

                this.getView().addDependent(this._oLogoutDialog); //gets views models and destgroyed when view is destroyed

            }

            this._oLogoutDialog.open(); //already loaded simplyy open the dialog

        },


        confirmLogout: function () {

            const oLoginModel = this.getModel("loginModel");
            const oEmployeeModel = this.getModel("employeeModel");
            const oTaskModel = this.getModel("taskModel");

            // Clear task data
            oTaskModel.setProperty("/selectedTask", {});
            oTaskModel.setProperty("/newTask", {});

            // Clear login credentials
            oLoginModel.setProperty("/login", {
                employeeId: "",
                password: ""
            });

            // Clear current user
            oLoginModel.setProperty("/currentUser", {
                employeeId: "",
                employeeName: "",
                role: "",
                department: "",
                designation: "",
                companyEmail: "",
                managerId: "",
                managerName: "",
                initials: ""
            });

            // Clear selected employee
            oEmployeeModel.setProperty("/selectedEmployee", {});

            // Close dialog
            this._oLogoutDialog.close();

            // Success message
            this.showSuccess("logoutSuccess");

            // Navigate to Login
            this.getRouter().navTo("RouteLogin");

        },

        closeLogoutDialog: function () {

            this._oLogoutDialog.close();

        },

    });

});