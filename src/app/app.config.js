(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/multi-card',{templateUrl:'src/app/modules/multi-card/views/multi-card.html',controller:'MultiCardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]).constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',endpoints:{cards:'/cards',cardsSummary:'/cards/summary',transactions:'/transactions',transactionsSummary:'/transactions/current-month-summary',authVerify:'/auth/verify'}});
})();