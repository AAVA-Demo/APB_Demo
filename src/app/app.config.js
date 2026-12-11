(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.example.com',timeout:2000}).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.view.html',controller:'dashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/card-management/views/cardList.view.html',controller:'cardListController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/card-management/views/cardDetail.view.html',controller:'cardDetailController',controllerAs:'vm'}).when('/cards/compare',{templateUrl:'src/app/card-management/views/cardComparison.view.html',controller:'cardListController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/spending-analytics/views/analytics.view.html',controller:'analyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}]).run(['$rootScope','$location','authService',function($rootScope,$location,authService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!authService.isAuthenticated()&&$location.path()!=='/login'){
event.preventDefault();
$location.path('/dashboard');
}
});
}]);})();