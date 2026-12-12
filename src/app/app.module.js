(function(){
'use strict';
angular.module('creditCardApp',['ngRoute']).config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard-kpi/dashboard-kpi.view.html',controller:'DashboardKPIController',controllerAs:'vm'})
.when('/dashboard-unified',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/card-management.view.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/category-insights',{templateUrl:'src/app/category-insights/category-insights.view.html',controller:'CategoryInsightsController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transaction-list.view.html',controller:'TransactionListController',controllerAs:'vm'})
.when('/transactions/:id',{templateUrl:'src/app/transactions/transaction-detail.view.html',controller:'TransactionDetailController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]).run(['AuthenticationService',function(AuthenticationService){
AuthenticationService.validateSession();
}]);
})();