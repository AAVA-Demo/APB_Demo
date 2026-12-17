/*
File: src/js/app.js
Description: Main AngularJS application module definition.
Author: Senior UI Engineer
Date: 2023-10-27
*/

// 1. MODULE
// Define the main application module, 'creditCardDashboardApp'.
// This module has a dependency on 'chart.js' for data visualizations.

(function() {
    'use strict';

    angular.module('creditCardDashboardApp', [
        'chart.js'
    ]);

})();
