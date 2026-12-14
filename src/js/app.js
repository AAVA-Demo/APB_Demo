/**
 * Main AngularJS Application Module
 * @author: Senior UI Engineer
 * @description: Defines the main application module and its dependencies.
 */

// Define the AngularJS application module
angular.module('creditCardDashboardApp', [
    'chart.js' // Include the angular-chart.js module for charts
]);

// Configuration for Chart.js to work with Bootstrap 5 and dark mode
angular.module('creditCardDashboardApp').config(['ChartJsProvider', function (ChartJsProvider) {
    // Configure all charts
    ChartJsProvider.setOptions({
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: '#666' // Default color
                }
            }
        },
        scales: {
            y: {
                ticks: {
                    color: '#666' // Default color
                }
            },
            x: {
                ticks: {
                    color: '#666' // Default color
                }
            }
        }
    });
}]);
