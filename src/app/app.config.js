(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'/api',timeout:5000}).config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/credit-card/views/card-list.html',controller:'CardListController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'AnalyticsDashboardController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('HttpInterceptorService');
}]).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!AuthService.isAuthenticated()&&next.$$route&&next.$$route.originalPath!=='/login'){
event.preventDefault();
AuthService.login();
}
});
}]);
})();