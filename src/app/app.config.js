(function(){
'use strict';
angular.module('app').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
angular.module('app').constant('API_BASE','https://api.creditcard.demo/v1');
})();