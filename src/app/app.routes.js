(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/views/dashboard/kpi-dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/views/cards/card-list.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/views/cards/card-detail.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/views/analytics/spending-dashboard.html',controller:'AnalyticsDashboardController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}]);
})();