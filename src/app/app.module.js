(function() {
'use strict';
angular.module('creditCardApp', ['ngRoute', 'ngResource', 'dashboardModule', 'cardManagementModule', 'analyticsModule'])
.config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.when('/card-management', {
templateUrl: 'src/app/modules/cardManagement/views/card-management.html',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/modules/analytics/views/analytics.html',
controller: 'AnalyticsController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
$httpProvider.interceptors.push('httpInterceptor');
}])
.run(['AuthService', function(AuthService) {
AuthService.validateSession();
}]);
})();