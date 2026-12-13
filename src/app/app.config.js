(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardCtrl',controllerAs:'vm'})
.when('/dashboard-kpi',{templateUrl:'src/app/dashboard/dashboardKPI.html',controller:'DashboardKPICtrl',controllerAs:'vm'})
.when('/dashboard-management',{templateUrl:'src/app/dashboard/dashboardManagement.html',controller:'DashboardManagementCtrl',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cardManagement/cardManagement.html',controller:'CardManagementCtrl',controllerAs:'vm'})
.when('/card-visualization',{templateUrl:'src/app/cardVisualization/cardVisualization.html',controller:'CardVisualizationCtrl',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsCtrl',controllerAs:'vm'})
.when('/category-analytics',{templateUrl:'src/app/categoryAnalytics/categoryAnalytics.html',controller:'CategoryAnalyticsCtrl',controllerAs:'vm'})
.when('/spending-analytics',{templateUrl:'src/app/spendingAnalytics/spendingAnalytics.html',controller:'SpendingAnalyticsCtrl',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transactions.html',controller:'TransactionCtrl',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();