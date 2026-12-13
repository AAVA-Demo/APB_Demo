(function(){
'use strict';
angular.module('creditCardApp',['ngRoute'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.otherwise({redirectTo:'/dashboard'});
}])
.run(['AuthService',function(AuthService){
AuthService.validateSession();
}]);
})();