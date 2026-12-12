(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/credit-card/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/multi-card',{templateUrl:'src/app/modules/credit-card/multi-card/views/multi-card.html',controller:'MultiCardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/credit-card/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('HttpInterceptorService');
}]);
})();