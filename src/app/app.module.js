(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboard','cardManagement','analytics']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/card-management/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/card-management/views/card-detail.html',controller:'CardManagementController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'AnalyticsDashboardController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}]);
})();