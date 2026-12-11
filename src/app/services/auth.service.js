(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var vm=this;
vm.validateUser=function(){
var deferred=$q.defer();
var token=$window.localStorage.getItem('authToken');
if(token){
deferred.resolve(token);
}else{
$http.post('/api/auth/validate',{}).then(function(response){
var newToken=response.data.token;
$window.localStorage.setItem('authToken',newToken);
deferred.resolve(newToken);
},function(error){
deferred.reject(error);
});
}
return deferred.promise;
};
vm.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-token-12345';
};
}]);
})();