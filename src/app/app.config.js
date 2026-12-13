(function(){
'use strict';
angular.module('creditCardApp').constant('API_ENDPOINTS',{BASE_URL:'https://api.creditcard.demo',CARDS:'/api/cards',TRANSACTIONS:'/api/transactions',AUTH:'/api/auth/validate'}).config(['$stateProvider','$urlRouterProvider',function($stateProvider,$urlRouterProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).state('cards',{url:'/cards',templateUrl:'src/app/cardManagement/cardManagement.html',controller:'CardManagementController',controllerAs:'vm'}).state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'});
}]).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$stateChangeStart',function(event,toState){
if(!AuthService.isAuthenticated()&&toState.name!=='login'){
event.preventDefault();
AuthService.validateSession();
}
});
}]);
})();