(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'/api'}).config(['$routeProvider',function($routeProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/modules/creditCard/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/modules/creditCard/views/card-details.html',controller:'CardSelectionController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'}).when('/analytics/transactions',{templateUrl:'src/app/modules/analytics/views/transaction-history.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]);
})();