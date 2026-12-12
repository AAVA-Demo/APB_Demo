(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$window',function($http,$window){
var token='mock-auth-token-12345';
var userId='user-001';
return{
getToken:function(){return token;},
getUserId:function(){return userId;},
isAuthenticated:function(){return!!token;}
};
}]);
})();