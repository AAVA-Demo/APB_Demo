(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboard','cardManagement','spendingAnalytics'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/views/card-list.html',controller:'CardListController',controllerAs:'vm'})
.when('/comparison',{templateUrl:'src/app/card-management/views/card-comparison.html',controller:'CardComparisonController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/spending-analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('AuthInterceptor');
}])
.factory('AuthInterceptor',['$window','$q',function($window,$q){
return{
request:function(config){
var token=$window.localStorage.getItem('authToken');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401||rejection.status===403){
$window.location.href='#!/login';
}
return $q.reject(rejection);
}
};
}])
.run(['$rootScope','AuthFactory',function($rootScope,AuthFactory){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!AuthFactory.isAuthenticated()&&next.$$route&&next.$$route.originalPath!=='/login'){
event.preventDefault();
$window.location.href='#!/login';
}
});
}]);
})();