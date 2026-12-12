(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboardModule','multiCardModule','spendingAnalyticsModule']).config(['$routeProvider',function($routeProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/modules/multi-card/views/card-list.html',controller:'MultiCardController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/modules/multi-card/views/card-detail.html',controller:'CardDetailController',controllerAs:'vm'}).when('/cards/compare',{templateUrl:'src/app/modules/multi-card/views/card-comparison.html',controller:'MultiCardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/spending-analytics/views/spending-analytics.html',controller:'SpendingAnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]);
})();