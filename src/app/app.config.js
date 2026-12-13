(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'/api',timeout:5000}).config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$httpProvider.interceptors.push('ApiInterceptor');
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/card-management/card-list.html',controller:'CardManagementController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]);
})();