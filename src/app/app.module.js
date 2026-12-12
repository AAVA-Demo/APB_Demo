(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboardModule','multiCardModule','spendingAnalyticsModule']).config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/card-list.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/cards/card-detail.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
angular.module('dashboardModule',['ngRoute']);
angular.module('multiCardModule',['ngRoute']);
angular.module('spendingAnalyticsModule',['ngRoute']);
})();