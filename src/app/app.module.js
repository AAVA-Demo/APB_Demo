(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngAnimate','creditCardDashboard','spendingAnalytics','cardManagement']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/modules/cardManagement/cardManagement.html',controller:'CardManagementController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}]);
})();