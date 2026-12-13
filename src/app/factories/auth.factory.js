(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window',function($window){var token=$window.sessionStorage.getItem('authToken')||'mock-jwt-token-12345';var userId=$window.sessionStorage.getItem('userId')||'user-001';return{getAuthToken:function(){return token;},getUserId:function(){return userId;},setAuthToken:function(newToken){token=newToken;$window.sessionStorage.setItem('authToken',newToken);},setUserId:function(newUserId){userId=newUserId;$window.sessionStorage.setItem('userId',newUserId);}};}]);
})();