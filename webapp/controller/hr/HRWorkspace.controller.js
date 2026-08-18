sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController"
], function (BaseController) {
    "use strict";

    return BaseController.extend("com.cs.employee.csnew.controller.hr.HRWorkspace", {

        onInit: function () {

            const oList = this.byId("hrMenuList");

            if (oList && oList.getItems().length) {

                oList.setSelectedItem(
                    oList.getItems()[0]
                );

            }

        },

        //==========================================================
        // SplitApp Menu Navigation
        //==========================================================

        onMenuPress: function (oEvent) {

            const sPageId = oEvent.getParameter("listItem") //gets cliked item
                .getCustomData()[0] //reads to get custom data of clicked item
                .getValue();

            this.byId("hrSplitApp").toDetail( //Find the SplitApp control whose id is hrSplitApp.
                this.byId(sPageId)
            );

        },

        //==========================================================
        // Header Actions
        //==========================================================

        onLogout: function () {

            this.openLogoutDialog();

        },



        // onToggleMaster: function () {

        //     const oSplitApp = this.byId("hrSplitApp");

        //     if (oSplitApp.getMasterShown()) {

        //         oSplitApp.hideMaster();

        //     } else {

        //         oSplitApp.showMaster();

        //     }

        // }
    });

});