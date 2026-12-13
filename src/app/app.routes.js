(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/',{redirectTo:'/dashboard'})
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.when('/kpi-dashboard',{templateUrl:'src/app/kpi-dashboard/kpi-dashboard.view.html',controller:'KPIDashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/card-list.view.html',controller:'CardListController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/card-management/card-detail.view.html',controller:'CardDetailController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transaction-list.view.html',controller:'TransactionListController',controllerAs:'vm'})
.when('/transactions/:transactionId',{templateUrl:'src/app/transactions/transaction-detail.view.html',controller:'TransactionDetailController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/spending-analytics',{templateUrl:'src/app/spending-analytics/spending-analytics.view.html',controller:'SpendingAnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]);
})();