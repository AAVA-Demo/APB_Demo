(function() {
'use strict';
angular.module('creditCardApp').config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.when('/multi-card', {
templateUrl: 'src/app/multi-card/views/multiCardDashboard.html',
controller: 'MultiCardController',
controllerAs: 'vm'
})
.when('/multi-card/:cardId', {
templateUrl: 'src/app/multi-card/views/cardDetailView.html',
controller: 'MultiCardController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/analytics/views/transactionAnalytics.html',
controller: 'VisualizationController',
controllerAs: 'vm'
})
.when('/analytics/:category', {
templateUrl: 'src/app/analytics/views/categoryBreakdown.html',
controller: 'VisualizationController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
}]);
})();