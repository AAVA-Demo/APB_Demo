(function() {
'use strict';
angular.module('creditCardApp').config(AppConfig).run(AppRun);
AppConfig.$inject = ['$routeProvider', '$locationProvider'];
function AppConfig($routeProvider, $locationProvider) {
$routeProvider
.when('/dashboard', {templateUrl: 'src/app/dashboard/dashboard.html', controller: 'DashboardController', controllerAs: 'vm'})
.when('/cards', {templateUrl: 'src/app/card-management/card-management.html', controller: 'CardManagementController', controllerAs: 'vm'})
.when('/analytics', {templateUrl: 'src/app/analytics/analytics.html', controller: 'AnalyticsController', controllerAs: 'vm'})
.otherwise({redirectTo: '/dashboard'});
}
AppRun.$inject = ['$rootScope', 'AuthService'];
function AppRun($rootScope, AuthService) {
$rootScope.$on('$routeChangeStart', function(event, next, current) {
if (!AuthService.isAuthenticated()) {
AuthService.mockLogin();
}
});
}
})();