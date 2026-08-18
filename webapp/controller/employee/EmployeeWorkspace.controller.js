sap.ui.define([
    "com/cs/employee/csnew/controller/BaseController",
    "sap/ui/core/Fragment",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (BaseController, Fragment, Filter, FilterOperator) {

    "use strict";


    return BaseController.extend(
        "com.cs.employee.csnew.controller.employee.EmployeeWorkspace",
        {


            onInit: function () {


                const oList = this.byId(
                    "employeeMenuList"
                );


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



                this.byId("employeeSplitApp")
                    .toDetail(
                        this.byId(sPageId)
                    );


            },


            //==========================================================
            // Logout
            //==========================================================

            onLogout: function () {


                this.openLogoutDialog();


            },
























            

            //==========================================================
            // Open Notifications
            //==========================================================

            // onOpenNotifications: function (oEvent) {


            //     const oButton = oEvent.getSource();


            //     if (!this._oNotificationPopover) {


            //         Fragment.load({

            //             name: "com.cs.employee.csnew.fragment.common.Notifications",

            //             controller: this


            //         }).then(function (oPopover) {


            //             this._oNotificationPopover = oPopover;


            //             this.getView()
            //                 .addDependent(
            //                     this._oNotificationPopover
            //                 );


            //             this._filterNotifications();


            //             this._oNotificationPopover.openBy(
            //                 oButton
            //             );


            //         }.bind(this));


            //     } else {


            //         this._filterNotifications();


            //         this._oNotificationPopover.openBy(
            //             oButton
            //         );


            //     }


            // },



            //==========================================================
            // Filter Notifications
            //==========================================================

            // _filterNotifications: function () {


            //     const sEmployeeId =
            //         this.getModel("loginModel")
            //             .getProperty("/currentUser/employeeId");



            //     const oList =
            //         this._oNotificationPopover
            //             .getContent()[0];



            //     const oBinding =
            //         oList.getBinding("items");



            //     if (oBinding) {


            //         oBinding.filter([

            //             new Filter(
            //                 "receiverId",
            //                 FilterOperator.EQ,
            //                 sEmployeeId
            //             )

            //         ]);


            //     }


            // }


        }
    );


});