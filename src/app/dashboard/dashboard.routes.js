(function(){
'use strict';
angular.module('creditCardApp')
.config(['$routeProvider',function($routeProvider){
$routeProvider.when('/dashboard',{
templateUrl:'src/app/dashboard/dashboard.view.html',
controller:'DashboardController',
controllerAs:'vm'
});
}]);
})();