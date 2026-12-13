(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
const self=this;
self.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-auth-token-12345';
};
self.isAuthenticated=function(){
return!!self.getToken();
};
}]);
})();