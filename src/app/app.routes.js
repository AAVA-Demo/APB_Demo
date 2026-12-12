(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard-interface.html',controller:'DashboardController',controllerAs:'vm'})
.when('/overview',{templateUrl:'src/app/overview/user-dashboard-ui.html',controller:'DashboardOverviewController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/multi-card-management/user-interface.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/insights',{templateUrl:'src/app/insights/user-interface.html',controller:'AnalyticsInsightsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}]);
})();