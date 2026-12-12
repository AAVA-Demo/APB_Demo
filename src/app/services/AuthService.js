(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
var TOKEN_KEY='cc_auth_token';
this.validateSession=function(){
var deferred=$q.defer();
var token=$window.localStorage.getItem(TOKEN_KEY);
if(token){
deferred.resolve(true);
}else{
var mockToken='mock_jwt_token_'+Date.now();
$window.localStorage.setItem(TOKEN_KEY,mockToken);
deferred.resolve(true);
}
return deferred.promise;
};
this.getToken=function(){
return $window.localStorage.getItem(TOKEN_KEY);
};
this.getAuthHeaders=function(){
return{'Authorization':'Bearer '+self.getToken()};
};
}]);
})();