(function(){
'use strict';
angular.module('creditCardApp',['ngRoute'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboardView.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/modules/cardManagement/views/cardManagementView.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/analytics/views/analyticsView.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();