sap.ui.define([], function () {

    "use strict";

    return {


        // ==========================================================
        // Status State
        // ==========================================================

        statusState: function (sStatus) {

            switch (sStatus) {

                //==========================================
                // Employee Onboarding
                //==========================================

                case "Pending HR":
                    return "Warning";

                case "IT In Progress":
                    return "Information";

                case "IT Approved":
                    return "Success";

                case "Pending Manager":
                    return "Information";

                case "Manager Approved":
                    return "Success";

                case "Onboarding Complete":
                    return "Success";

                case "Rejected":
                    return "Error";

                case "IT Rejected":
                    return "Error";

                case "Manager Rejected HR":
                case "Manager Rejected IT":
                    return "Error";

                //==========================================
                // Task Management
                //==========================================

                case "Assigned":
                    return "Information";

                case "In Progress":
                    return "Information";

                case "Pending Manager Review":
                    return "Warning";

                case "Completed":
                    return "Success";

                case "Approved":
                    return "Success";

                case "Manager Rejected":
                    return "Error";

                default:
                    return "None";
            }

        },


        // ==========================================================
        // Progress State
        // ==========================================================

        progressState: function (iProgress) {


            iProgress = Number(iProgress);


            if (iProgress >= 100) {
                return "Success";
            }


            if (iProgress >= 75) {
                return "Information";
            }


            if (iProgress >= 25) {
                return "Warning";
            }


            return "Error";

        },


        // ==========================================================
        // Progress Text
        // ==========================================================

        progressText: function (iProgress) {

            return (iProgress || 0) + "%";

        },


        // ==========================================================
        // Priority State
        // ==========================================================

        priorityState: function (sPriority) {


            switch (sPriority) {


                case "High":
                    return "Error";


                case "Medium":
                    return "Warning";


                case "Low":
                    return "Success";


                default:
                    return "None";

            }

        },


        // ==========================================================
        // Date Formatter
        // ==========================================================

        formatDate: function (sDate) {


            if (!sDate) {
                return "";
            }


            return new Date(sDate)
                .toLocaleDateString("en-GB");


        },


        // ==========================================================
        // Avatar Initials
        // ==========================================================

        initials: function (sName) {


            if (!sName) {
                return "";
            }


            return sName
                .split(" ")
                .map(function (sWord) {

                    return sWord
                        .charAt(0)
                        .toUpperCase();

                })
                .join("");


        }


    };

});