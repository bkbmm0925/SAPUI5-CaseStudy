sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController"
], function (BaseController) {

    "use strict";

    return BaseController.extend(
        "com.cs.employee.csnew.controller.it.ITWorkspace",
        {


            onInit: function () {

                const oList = this.byId("itMenuList");

                if (oList && oList.getItems().length) {

                    oList.setSelectedItem(
                        oList.getItems()[0]
                    );

                }

            },


            //==========================================================
            // SplitApp Navigation
            //==========================================================

            onMenuPress: function (oEvent) {

                const sPageId = oEvent
                    .getParameter("listItem")
                    .getCustomData()[0]
                    .getValue();


                this.byId("itSplitApp")
                    .toDetail(
                        this.byId(sPageId)
                    );

            },


            //==========================================================
            // Header Actions
            //==========================================================

            onLogout: function () {

                this.openLogoutDialog();

            }


        }
    );

});