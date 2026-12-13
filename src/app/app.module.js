(function(){
'use strict';
angular.module('creditCardApp',['ngRoute']).config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/',{templateUrl:'src/app/dashboard/dashboard-ui.html',controller:'DashboardUIController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics-ui.html',controller:'AnalyticsUIController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]).run(['UserAuthenticationService',function(UserAuthenticationService){
UserAuthenticationService.authenticate();
}]);
})();