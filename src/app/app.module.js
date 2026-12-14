(function(){
'use strict';
angular.module('creditCardApp',['ui.router','ngAnimate','chart.js'])
.config(['$stateProvider','$urlRouterProvider',function($stateProvider,$urlRouterProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard',{url:'/dashboard',templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.state('cardManagement',{url:'/cards',templateUrl:'src/app/modules/card-management/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.state('analytics',{url:'/analytics',templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'});
}]);
})();