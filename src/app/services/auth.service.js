(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$q','$window',function($http,$q,$window){
const API_BASE='/api';
let currentUser=null;
return{
validateSession:function(){
const deferred=$q.defer();
const token=$window.sessionStorage.getItem('authToken');
if(!token){
deferred.reject({error:'No authentication token'});
return deferred.promise;
}
$http.get(`${API_BASE}/auth/validate`,{headers:{Authorization:`Bearer ${token}`}}).then(function(response){
currentUser={userId:response.data.userId,username:response.data.username,token:token,cardIds:response.data.cardIds||[]};
deferred.resolve(currentUser);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCurrentUser:function(){
return currentUser;
},
setToken:function(token){
$window.sessionStorage.setItem('authToken',token);
},
logout:function(){
$window.sessionStorage.removeItem('authToken');
currentUser=null;
}
};
}]);
})();