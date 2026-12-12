(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/',{redirectTo:'/dashboard'})
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboardView.html',controller:'dashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cardManagement/views/cardListView.html',controller:'cardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analyticsView.html',controller:'analyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]);
})();