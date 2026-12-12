(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/cc-dashboard/dashboard-kpi.html',controller:'DashboardKpiController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transactions.html',controller:'TransactionController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/spending-insights/insights.html',controller:'InsightsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();