(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',timeout:10000}).config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/transactions',{templateUrl:'src/app/modules/transactions/views/transaction-list.html',controller:'TransactionController',controllerAs:'vm'}).when('/transactions/:transactionId',{templateUrl:'src/app/modules/transactions/views/transaction-detail.html',controller:'TransactionController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!AuthService.isAuthenticated()){
AuthService.authenticate();
}
});
}]);
})();