(function(){
'use strict';
class AuthService{
constructor($window,$http,API_CONFIG){
this.$window=$window;
this.$http=$http;
this.API_CONFIG=API_CONFIG;
}
getToken(){
return this.$window.sessionStorage.getItem('authToken')||'mock-token-12345';
}
setToken(token){
this.$window.sessionStorage.setItem('authToken',token);
}
isAuthenticated(){
return!!this.getToken();
}
}
AuthService.$inject=['$window','$http','API_CONFIG'];
angular.module('creditCardApp').service('AuthService',AuthService);
})();