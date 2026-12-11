(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngAnimate','dashboard','cardManagement','analytics']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/card-management',{templateUrl:'src/app/card-management/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]).run(['AuthService',function(AuthService){
AuthService.initSession();
}]);
})();