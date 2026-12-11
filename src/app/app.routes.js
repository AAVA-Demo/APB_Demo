(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.otherwise({redirectTo:'/dashboard'});
}]);
})();