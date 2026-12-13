(function(){
'use strict';
angular.module('creditCardApp').factory('AuthenticationFactory',['$window','$http',function($window,$http){
var factory={};
factory.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-token-12345';
};
factory.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
factory.isAuthenticated=function(){
return !!factory.getToken();
};
factory.logout=function(){
$window.localStorage.removeItem('authToken');
};
return factory;
}]);
})();