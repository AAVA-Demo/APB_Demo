(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',AuthFactory);
AuthFactory.$inject=['$window','$http'];
function AuthFactory($window,$http){
var tokenKey='cc_auth_token';
return{getAuthToken:function(){return $window.localStorage.getItem(tokenKey)||'mock-jwt-token-12345';},setAuthToken:function(token){$window.localStorage.setItem(tokenKey,token);},clearAuthToken:function(){$window.localStorage.removeItem(tokenKey);},isAuthenticated:function(){return!!this.getAuthToken();},injectAuthHeader:function(config){config.headers=config.headers||{};config.headers.Authorization='Bearer '+this.getAuthToken();return config;}};
}
})();