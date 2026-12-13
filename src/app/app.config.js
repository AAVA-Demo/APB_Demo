(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'dashboardCtrl',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/views/card-list.html',controller:'cardManagementCtrl',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'analyticsCtrl',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]).constant('API_BASE_URL','https://api.creditcard.demo/v1');
})();