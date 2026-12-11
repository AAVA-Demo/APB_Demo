(function(){
'use strict';
angular.module('dashboard.module').config(['$routeProvider',function($routeProvider){
$routeProvider.when('/dashboard',{
templateUrl:'src/app/dashboard/views/dashboard.html',
controller:'DashboardController',
controllerAs:'vm'
});
}]);
})();