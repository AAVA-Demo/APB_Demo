(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transactions.html',controller:'TransactionController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push(['$q','toastr',function($q,toastr){
return{
responseError:function(rejection){
if(rejection.status===401){
toastr.error('Unauthorized access','Error');
}else if(rejection.status===500){
toastr.error('Server error occurred','Error');
}else{
toastr.error('Request failed','Error');
}
console.error('HTTP Error:',rejection);
return $q.reject(rejection);
}
};
}]);
}]);
})();