(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/modules/card-management/card-list.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/modules/card-management/card-detail.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push(['$q','$injector',function($q,$injector){
return{
request:function(config){
var token=localStorage.getItem('authToken');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
console.error('Unauthorized access');
}
return $q.reject(rejection);
}
};
}]);
}]);
})();