(function(){
'use strict';
angular.module('creditCardApp',['ngRoute'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardKPIController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/multicard/multicard.view.html',controller:'MultiCardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'CategorySpendingController',controllerAs:'vm'})
.when('/insights',{templateUrl:'src/app/insights/insights.view.html',controller:'TransactionInsightsController',controllerAs:'vm'})
.when('/management',{templateUrl:'src/app/management/management.view.html',controller:'CardManagementController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}])
.run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.currentUser=AuthService.getUserId();
}]);
})();