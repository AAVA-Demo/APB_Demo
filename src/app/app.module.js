(function(){
'use strict';
angular.module('creditCardApp',['ui.router','chart.js'])
.config(['$stateProvider','$urlRouterProvider',function($stateProvider,$urlRouterProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/views/dashboard.html',controller:'dashboardController',controllerAs:'vm'})
.state('cards',{url:'/cards',templateUrl:'src/app/card-management/views/card-list.html',controller:'cardListController',controllerAs:'vm'})
.state('cardDetails',{url:'/cards/:cardId',templateUrl:'src/app/card-management/views/card-details.html',controller:'cardDetailsController',controllerAs:'vm'})
.state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'analyticsController',controllerAs:'vm'})
.state('category',{url:'/analytics/category/:categoryName',templateUrl:'src/app/analytics/views/category-breakdown.html',controller:'categoryController',controllerAs:'vm'});
}])
.run(['$http','authService',function($http,authService){
$http.defaults.headers.common['Authorization']='Bearer '+authService.getToken();
}]);
})();