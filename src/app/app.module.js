(function() {
'use strict';
angular.module('creditCardApp', ['ngRoute'])
.config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
controller: 'dashboardController',
controllerAs: 'vm'
})
.when('/cards', {
templateUrl: 'src/app/modules/cardManagement/views/cardManagement.html',
controller: 'cardManagementController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/modules/analytics/views/analytics.html',
controller: 'analyticsController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
}]);
})();