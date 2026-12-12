(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window','$http',function($window,$http){
const factory={};
factory.getAuthToken=function(){
return $window.sessionStorage.getItem('authToken')||'mock-auth-token-12345';
};
factory.getUserId=function(){
return $window.sessionStorage.getItem('userId')||'user-001';
};
factory.isAuthenticated=function(){
const token=factory.getAuthToken();
const expiry=$window.sessionStorage.getItem('sessionExpiry');
if(!token)return false;
if(expiry&&new Date(expiry)<new Date())return false;
return true;
};
factory.setSession=function(token,userId,expiry){
$window.sessionStorage.setItem('authToken',token);
$window.sessionStorage.setItem('userId',userId);
$window.sessionStorage.setItem('sessionExpiry',expiry);
};
factory.clearSession=function(){
$window.sessionStorage.clear();
};
return factory;
}]);
})();