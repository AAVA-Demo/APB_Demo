(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard-overview/dashboard-overview.html',controller:'DashboardOverviewController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/card-list.html',controller:'CardListController',controllerAs:'vm'})
.when('/kpi-dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/card-analysis',{templateUrl:'src/app/card-analysis/card-analysis.html',controller:'CardAnalysisController',controllerAs:'vm'})
.when('/transaction-analytics',{templateUrl:'src/app/transaction-analytics/transaction-analytics.html',controller:'TransactionAnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();