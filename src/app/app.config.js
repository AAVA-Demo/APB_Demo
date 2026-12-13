(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/modules/creditCard/views/cardPortfolio.html',controller:'CardPortfolioController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/analytics/views/analyticsDashboard.html',controller:'AnalyticsDashboardController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('ApiGatewayService');
}]);
})();