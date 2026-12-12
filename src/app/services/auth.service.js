(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
const TOKEN_KEY='cc_auth_token';
this.validateToken=function(){
const deferred=$q.defer();
const token=$window.localStorage.getItem(TOKEN_KEY);
if(token){
$http.get('/api/auth/validate',{headers:{Authorization:'Bearer '+token}}).then(function(response){
if(response.data.valid){
deferred.resolve(true);
}else{
deferred.reject('Invalid token');
}
},function(error){
deferred.reject('Token validation failed');
});
}else{
const mockToken='mock_jwt_token_'+Date.now();
$window.localStorage.setItem(TOKEN_KEY,mockToken);
deferred.resolve(true);
}
return deferred.promise;
};
this.getToken=function(){
return $window.localStorage.getItem(TOKEN_KEY);
};
}]);
})();