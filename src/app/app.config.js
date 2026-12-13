(function(){
'use strict';
angular.module('creditCardApp').config(['$stateProvider','$urlRouterProvider',function($stateProvider,$urlRouterProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'}).state('dashboardKpi',{url:'/dashboard-kpi',templateUrl:'src/app/dashboard/dashboard-kpi.view.html',controller:'DashboardKpiController',controllerAs:'vm'}).state('cards',{url:'/cards',templateUrl:'src/app/cards/card-management.view.html',controller:'CardManagementController',controllerAs:'vm'}).state('cardTracking',{url:'/card-tracking',templateUrl:'src/app/cards/card-tracking.view.html',controller:'CardTrackingController',controllerAs:'vm'}).state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'}).state('spendingAnalytics',{url:'/spending-analytics',templateUrl:'src/app/analytics/spending-analytics.view.html',controller:'SpendingAnalyticsController',controllerAs:'vm'});
}]).run(['AuthService',function(AuthService){
AuthService.initialize();
}]);
})();