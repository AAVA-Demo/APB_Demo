(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','creditCardDashboard','cardManagement','spendingAnalytics']).config(['$routeProvider',function($routeProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/modules/card-management/views/card-list.html',controller:'CardListController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/spending-analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]);
})();