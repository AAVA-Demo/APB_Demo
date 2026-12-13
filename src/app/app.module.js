(function(){
'use strict';
angular.module('creditCardApp',['ngRoute'])
.config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.when('/dashboard-overview',{templateUrl:'src/app/dashboard/dashboard-overview.view.html',controller:'DashboardOverviewController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/card-management.view.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/card-management/card-detail.view.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/multi-cards',{templateUrl:'src/app/card-management/multi-card.view.html',controller:'MultiCardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/category-analytics',{templateUrl:'src/app/analytics/category-analytics.view.html',controller:'CategoryAnalyticsController',controllerAs:'vm'})
.when('/insights',{templateUrl:'src/app/analytics/insights.view.html',controller:'InsightsController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transactions.view.html',controller:'TransactionController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();