sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController",
    "com/cs/employee/csnew/formatter/formatter"
], function (
    BaseController,
    formatter
) {

    "use strict";


    return BaseController.extend(
        "com.cs.employee.csnew.controller.it.pages.Progress",
        {

            formatter: formatter,

            onInit: function () {


            },


            //==========================================================
            // Search Progress
            //==========================================================

            onSearchProgress: function (oEvent) {


                const sQuery = oEvent
                    .getParameter("newValue");


                this.filterTable(
                    this.byId("itProgressTable"),
                    sQuery,
                    [
                        "employeeId",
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


                this.byId("itProgressTable")
                    .getBinding("items")
                    .refresh();


            }
            


        }
    );


});