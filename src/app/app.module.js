(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboardModule','creditCardModule','analyticsModule'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/modules/creditCard/views/card-list.html',controller:'CardListController',controllerAs:'vm'})
.when('/cards/compare',{templateUrl:'src/app/modules/creditCard/views/card-comparison.html',controller:'CardComparisonController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}])
.run(['AuthService',function(AuthService){
AuthService.initialize();
}]);
})();