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
        "com.cs.employee.csnew.controller.manager.pages.Progress",
        {

            formatter: formatter,
            onInit: function () { //for instant loads

                this.getView().addEventDelegate({ //addtach events to View

                    onAfterShow: function () { //run evy time page gets visible

                        const sManagerId = this.getModel("loginModel")
                            .getProperty("/currentUser/employeeId");

                        const oBinding = this.byId("managerProgressTable")
                            .getBinding("items");

                        if (oBinding) {

                            oBinding.filter([

                                new Filter(
                                    "managerId",
                                    FilterOperator.EQ,
                                    sManagerId
                                )

                            ]);

                        }

                    }.bind(this)

                });

            },


            //==========================================================
            // Search Progress
            //==========================================================

            onSearchProgress: function (oEvent) {


                const sQuery = oEvent
                    .getParameter("newValue");


                this.filterTable(
                    this.byId("managerProgressTable"),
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


                this.byId("managerProgressTable")
                    .getBinding("items")
                    .refresh();


            }


        }
    );


});