(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'/api'}).config(['$routeProvider',function($routeProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/credit-card/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/credit-card/views/card-detail.html',controller:'CardDetailController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(){
AuthService.validateSession();
});
}]);
})();