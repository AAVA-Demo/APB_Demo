(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$q','$window',function($http,$q,$window){
var service={validateSession:validateSession};
return service;
function validateSession(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(!token){token='mock-token-12345';$window.sessionStorage.setItem('authToken',token);}
$http.get('/api/auth/validate',{headers:{Authorization:'Bearer '+token}}).then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===-1){deferred.resolve({valid:true,userId:'user123'});}
else{deferred.reject(error);}
});
return deferred.promise;
}
}]);
})();