(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/creditCardDashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/modules/transactionMonitoring/views/transactions.html',controller:'TransactionController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/spendingAnalytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();