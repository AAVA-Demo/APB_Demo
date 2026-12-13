(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboard.overview','dashboard.kpi','dashboard.kpiMgmt','creditCard.management','creditCard.multiManagement','creditCard.portfolio','analytics.spending','analytics.insights'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard-overview.html',controller:'DashboardOverviewController',controllerAs:'vm'})
.when('/dashboard-kpi',{templateUrl:'src/app/dashboard/dashboard-kpi.html',controller:'DashboardKPIController',controllerAs:'vm'})
.when('/dashboard-ui',{templateUrl:'src/app/dashboard/dashboard-ui.html',controller:'DashboardUIController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/credit-card/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards-interface',{templateUrl:'src/app/credit-card/card-management-interface.html',controller:'CardManagementInterfaceController',controllerAs:'vm'})
.when('/cards-ui',{templateUrl:'src/app/credit-card/card-management-ui.html',controller:'CardManagementUIController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/spending-analytics.html',controller:'SpendingAnalyticsController',controllerAs:'vm'})
.when('/analytics-dashboard',{templateUrl:'src/app/analytics/analytics-dashboard.html',controller:'AnalyticsDashboardController',controllerAs:'vm'})
.when('/analytics-ui',{templateUrl:'src/app/analytics/analytics-ui.html',controller:'AnalyticsUIController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();