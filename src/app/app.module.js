(function(){
'use strict';
angular.module('creditCardApp',['ngRoute']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transactions.html',controller:'TransactionController',controllerAs:'vm'})
.when('/transactions/:transactionId',{templateUrl:'src/app/transactions/transactionDetail.html',controller:'TransactionController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('!');
}]).run(['$rootScope','authService',function($rootScope,authService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!authService.isAuthenticated()){
authService.login();
}
});
}]);
})();