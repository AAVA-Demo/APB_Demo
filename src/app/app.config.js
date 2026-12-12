angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/dashboard/dashboardView.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.when('/cards', {
templateUrl: 'src/app/cards/cardListView.html',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/analytics/analyticsView.html',
controller: 'AnalyticsController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
}]);