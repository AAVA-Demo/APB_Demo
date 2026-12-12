(function() {
'use strict';
angular.module('creditCardApp', ['ngRoute', 'creditCardDashboard', 'cardManagement', 'spendingAnalytics'])
.config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
$routeProvider
.when('/', {
redirectTo: '/dashboard'
})
.when('/dashboard', {
templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.when('/cards', {
templateUrl: 'src/app/modules/card-management/views/card-list.html',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.when('/cards/:cardId', {
templateUrl: 'src/app/modules/card-management/views/card-detail.html',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/modules/analytics/views/analytics-dashboard.html',
controller: 'AnalyticsController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
}])
.run(['$rootScope', '$location', 'AuthService', function($rootScope, $location, AuthService) {
$rootScope.$on('$routeChangeStart', function(event, next, current) {
if (!AuthService.isAuthenticated()) {
AuthService.authenticate();
}
});
}]);
})();